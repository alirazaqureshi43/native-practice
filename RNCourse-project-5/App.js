import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AllPlaces from './screens/AllPlaces';
import AddPlace from './screens/AddPlace';
import IconButton from './components/UI/IconButton';
import { Colors } from './constants/colors';
import Map from './screens/Map';
import { init } from './util/database';
import { useEffect, useState } from 'react';
import AppLoading from 'expo-app-loading';


export default function App() {
  const [dbInitialized, setDbInitialized] = useState(false);
  const Stack = createNativeStackNavigator();

  useEffect(() => {
    const initializeDatabase = async () => {
      try {
        await init();
        setDbInitialized(true);
      } catch (error) {
        console.log(error);
      }
    }
    initializeDatabase();
  }, []);
  
  if (!dbInitialized) {
    return <AppLoading />;
  }
  return (
      <>
      <StatusBar style='dark'/>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:Colors.primary500},
         headerTintColor:Colors.gray700, contentStyle:{backgroundColor:Colors.gray700 }}}>
          <Stack.Screen name='AllPlaces' 
          options={({navigation})=>({
            title:'All Places', 
            headerRight:({tintColor})=> <IconButton icon='add' size={24} color={tintColor}
           onPress={()=> navigation.navigate('AddPlace')}/>
          })}
           component={AllPlaces}/>
          <Stack.Screen name='AddPlace' options={{title:'Add Place'}} component={AddPlace}/>
          <Stack.Screen name='Map' options={{title:'Map'}} component={Map}/>
        </Stack.Navigator>  
      </NavigationContainer>
      </>
  );
}

  