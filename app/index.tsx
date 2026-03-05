import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { styles } from './css/style';
import {Link} from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Pagina inicial</Text>
      <link style={styles.btn}href="/">voltar</link>
      <StatusBar style="auto" />
    </View>
  );

}