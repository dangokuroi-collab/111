const { Order, OrderItem, Product, sequelize } = require('../models/index');
const AppError = require('../error_handler/AppError');
const wrapAsync = require('../error_handler/AsyncError');

const newOrder = wrapAsync(async (req, res, next) => {
  const {
    shippingInfo,
    orderItems,
    paymentMethod,
    paymentInfo,
    itemsPrice,
    taxPrice,
    shippingCharges,
    totalAmount,
  } = req.body;

  if (
    !shippingInfo ||
    !orderItems ||
    !paymentMethod ||
    !itemsPrice ||
    !taxPrice ||
    !totalAmount
  ) {
    return next(new AppError('some of the input fields is missing', 401));
  }

  const transaction = await sequelize.transaction();

  try {
    const order = await Order.create({
      address: shippingInfo.address,
      city: shippingInfo.city,
      country: shippingInfo.country,
      pinCode: parseInt(shippingInfo.pinCode),
      paymentMethod,
      paymentId: paymentInfo?.id,
      paymentStatus: paymentInfo?.status,
      itemsPrice: parseFloat(itemsPrice),
      taxPrice: parseFloat(taxPrice),
      shippingCharges: parseFloat(shippingCharges || 0),
      totalAmount: parseFloat(totalAmount),
      userId: req.rootUser.id,
    }, { transaction });

    for (let i = 0; i < orderItems.length; i++) {
      await OrderItem.create({
        name: orderItems[i].name,
        price: parseFloat(orderItems[i].price),
        quantity: parseInt(orderItems[i].quantity),
        image: orderItems[i].image,
        OrderId: order.id,
        productId: orderItems[i].product,
      }, { transaction });

      const product = await Product.findByPk(orderItems[i].product, { transaction });
      if (product) {
        product.stock -= parseInt(orderItems[i].quantity);
        await product.save({ transaction });
      }
    }

    await transaction.commit();

    res.status(201).json({
      success: true,
      message: 'Order Placed Successfully',
    });
  } catch (error) {
    await transaction.rollback();
    return next(error);
  }
});

const getAdminOrders = wrapAsync(async (req, res, next) => {
  const orders = await Order.findAll({
    include: [{ model: OrderItem, as: 'orderItems' }],
  });

  res.status(200).json({
    success: true,
    orders,
  });
});

const getMyOrders = wrapAsync(async (req, res, next) => {
  const orders = await Order.findAll({
    where: { userId: req.rootUser.id },
    include: [{ model: OrderItem, as: 'orderItems' }],
  });

  res.status(200).json({
    success: true,
    orders,
  });
});

const getSingleOrder = wrapAsync(async (req, res, next) => {
  const order = await Order.findByPk(req.params.id, {
    include: [{ model: OrderItem, as: 'orderItems' }],
  });

  if (!order) return next(new AppError('Order Not Found', 404));

  res.status(200).json({
    success: true,
    order,
  });
});

const proccessOrder = wrapAsync(async (req, res, next) => {
  const order = await Order.findByPk(req.params._id);
  if (!order) return next(new AppError('Order Not Found', 404));

  if (order.orderStatus === 'Preparing') order.orderStatus = 'Shipped';
  else if (order.orderStatus === 'Shipped') {
    order.orderStatus = 'Delivered';
    order.deliveredAt = new Date();
  } else return next(new AppError('Order Already Delivered', 400));

  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order Processed Successfully',
  });
});

const processPayment = wrapAsync(async (req, res, next) => {
  // Mocking payment intent for removal of Stripe
  res.status(200).json({
    success: true,
    client_secret: 'mock_secret_' + Math.random().toString(36).substring(7),
  });
});

module.exports = {
  newOrder,
  getAdminOrders,
  getSingleOrder,
  processPayment,
  proccessOrder,
  getMyOrders,
};
