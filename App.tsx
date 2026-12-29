import { StyleSheet, Text, View } from 'react-native';
import DasboardScreen from '@/modules/dashboard/screens/dashboard.screen';
export default function App() {
  return (
    <View style={styles.container}>
      <Text>Welcome to fintrack-Manage your finances</Text>
      <Text>Your personal finance tracker</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
