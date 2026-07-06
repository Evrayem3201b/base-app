import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import AuthForm from '@/components/auth/AuthForm';
import {apiClient} from '../../../api/src/lib/api-client';

export default async function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text>Hello, You are logged in!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
