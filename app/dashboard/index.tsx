import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { styles } from '../css/style';
export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text>Dashboard</Text>
      <link href="/">voltar</link>
      <StatusBar style="auto" />
    </View>
  );

}