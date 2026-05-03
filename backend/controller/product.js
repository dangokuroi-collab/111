const { Product, ProductImage, Category } = require('../models/index');
const AppError = require('../error_handler/AppError');
const wrapAsync = require('../error_handler/AsyncError');
const { Op } = require('sequelize');

const createproduct = wrapAsync(async (req, res, next) => {
  const { name, description, category, price, stock } = req.body;

  if (!name || !description || !category || !price || !stock) {
    return next(new AppError('some of the input fields is missing', 404));
  }
  if (!req.file) {
    return next(new AppError('product image not found', 404));
  }

  const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

  const product = await Product.create({
    name,
    description,
    categoryId: category,
    price: parseFloat(price),
    stock: parseInt(stock),
  });

  await ProductImage.create({
    url: imageUrl,
    ProductId: product.id,
  });

  res.status(200).json({
    success: true,
    message: 'Product Created Successfully',
  });
});

const readallproduct = wrapAsync(async (req, res) => {
  const { keyword, category } = req.query;

  const where = {};
  if (keyword) {
    where.name = {
      [Op.iLike]: `%${keyword}%`,
    };
  }
  if (category) {
    where.categoryId = category;
  }

  const products = await Product.findAll({
    where,
    include: [
      { model: Category, as: 'category' },
      { model: ProductImage, as: 'images' },
    ],
  });

  res.status(200).json({
    success: true,
    products,
  });
});

const readsingleproduct = wrapAsync(async (req, res, next) => {
  const product = await Product.findByPk(req.params._id, {
    include: [
      { model: Category, as: 'category' },
      { model: ProductImage, as: 'images' },
    ],
  });
  if (!product) {
    return next(new AppError('product not found', 404));
  }
  res.status(200).json({ success: true, product });
});

const updateproduct = wrapAsync(async (req, res, next) => {
  let product = await Product.findByPk(req.params._id);

  if (!product) {
    return next(new AppError('product not found', 404));
  }

  const { name, description, category, price, stock } = req.body;

  if (name) product.name = name;
  if (description) product.description = description;
  if (category) product.categoryId = category;
  if (price) product.price = parseFloat(price);
  if (stock) product.stock = parseInt(stock);

  await product.save();

  res.status(200).json({
    success: true,
    message: 'Product Updated Successfully',
  });
});

const addProductImage = wrapAsync(async (req, res, next) => {
  const product = await Product.findByPk(req.params.id);
  if (!product) return next(new AppError('Product not found', 404));

  if (!req.file) return next(new AppError('Please add image', 400));

  const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

  await ProductImage.create({
    url: imageUrl,
    ProductId: product.id,
  });

  res.status(200).json({
    success: true,
    message: 'Image Added Successfully',
  });
});

const deleteProductImage = wrapAsync(async (req, res, next) => {
  const imageId = req.query.imageId;

  if (!imageId) return next(new AppError('Please Image Id', 400));
  const image = await ProductImage.findByPk(imageId);

  if (!image) return next(new AppError("Image doesn't exist", 400));

  await image.destroy();

  res.status(200).json({
    success: true,
    message: 'Image Deleted Successfully',
  });
});

const removeproduct = wrapAsync(async (req, res, next) => {
  let product = await Product.findByPk(req.params._id);
  if (!product) {
    return next(new AppError('product not found', 404));
  }

  await product.destroy();
  res.status(200).json({
    success: true,
    message: 'Product Deleted Successfully',
  });
});

const getAdminProducts = wrapAsync(async (req, res, next) => {
  const products = await Product.findAll({
    include: [
      { model: Category, as: 'category' },
      { model: ProductImage, as: 'images' },
    ],
  });

  const outOfStock = products.filter((i) => parseInt(i.stock) === 0);

  res.status(200).json({
    success: true,
    products,
    outOfStock: outOfStock.length,
    inStock: products.length - outOfStock.length,
  });
});

const addCategory = wrapAsync(async (req, res, next) => {
  await Category.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Category Added Successfully',
  });
});

const getAllCategories = wrapAsync(async (req, res, next) => {
  const categories = await Category.findAll({});

  res.status(200).json({
    success: true,
    categories,
  });
});

const deleteCategory = wrapAsync(async (req, res, next) => {
  const category = await Category.findByPk(req.params._id);
  if (!category) return next(new AppError('Category Not Found', 404));

  await Product.update({ categoryId: null }, { where: { categoryId: category.id } });

  await category.destroy();

  res.status(200).json({
    success: true,
    message: 'Category Deleted Successfully',
  });
});

module.exports = {
  createproduct,
  readallproduct,
  readsingleproduct,
  removeproduct,
  updateproduct,
  getAdminProducts,
  addProductImage,
  deleteProductImage,
  addCategory,
  getAllCategories,
  deleteCategory,
};
