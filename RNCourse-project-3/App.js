
import { StyleSheet,Text,View} from 'react-native';
import CategoryScreen from './screens/CategoryScreen';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import MealDetailScreen from './screens/MealDetailScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FavouriteScreen from './screens/FavouriteScreen';
import FavouriteContextProvider from './store/favourite-context';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator
    screenOptions={{
      headerStyle: {backgroundColor: '#24180f'},
      headerTintColor: 'white',
      headerTitleStyle: {fontWeight: 'bold'},
    }}>
      <Drawer.Screen name="MealsCategories" component={CategoryScreen} />
      <Drawer.Screen name="Favourites" component={FavouriteScreen} />
    </Drawer.Navigator>
  )
}
export default function App() {
 
  return (
  <>
  <StatusBar style="light" />
  <FavouriteContextProvider>
  <NavigationContainer> 
    <Stack.Navigator screenOptions={{
      headerStyle: {backgroundColor: '#24180f'},
      headerTintColor: 'white',
      headerTitleStyle: {fontWeight: 'bold'},
    }}>
      <Stack.Screen name="Drawer" component={DrawerNavigator}
        options={{
          title: 'All Categories',
          headerShown: false,
        }}/>
      <Stack.Screen name="MealsOverview" component={MealsOverviewScreen}/>
      <Stack.Screen name="MealDetail" component={MealDetailScreen} />
    </Stack.Navigator>
    </NavigationContainer>
    </FavouriteContextProvider>
    </>
  );
}

