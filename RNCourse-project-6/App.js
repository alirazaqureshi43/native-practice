import { Text, StyleSheet, View, Button } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowAlert: true,
  }),
});

export default function App() {
 
  function sendNotification(){
    Notifications.scheduleNotificationAsync({
      content: {
      title: 'Hello',
      body: 'World',
      data:{
        userName: 'John Doe',
      },
      trigger: {
        seconds: 5,
      }
      }
    })
  }

  return (
    <>
      <View style={styles.container}>
      <Button title="Send Notification" onPress={sendNotification} />
    </View>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'red',
    fontSize: 20,
    fontWeight: 'bold',
  },
});