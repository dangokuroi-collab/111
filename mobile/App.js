import { StatusBar, StyleSheet, Text, View } from 'react-native';
import Main from './Main';
import { Provider } from 'react-redux';
import { store } from './stateManagement/store';
import { colors } from './styles/style';

export default function App() {
  return (
    <Provider store={store}>
      <Main />
      <StatusBar backgroundColor={colors.color1} />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
