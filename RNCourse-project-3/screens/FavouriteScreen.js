import { Text, View, FlatList } from 'react-native'
import { FavouriteContext } from '../store/favourite-context';
import { useContext } from 'react';
import { MEALS } from '../data/dummy-data';
import MealItem from '../components/MealItem';

const FavouriteScreen = () => {
  const favouriteMealContext = useContext(FavouriteContext);
  const favouriteMeals = MEALS.filter((meal) => favouriteMealContext.ids.includes(meal.id));
  function renderFavouriteMeal(itemData){
    const MealItemProps = {
      title: itemData.item.title,
      imageUrl: itemData.item.imageUrl,
      affordability: itemData.item.affordability,
      complexity: itemData.item.complexity,
      duration: itemData.item.duration,
      id: itemData.item.id,
    }
    return <MealItem {...MealItemProps} />
  }

  if (favouriteMeals.length === 0) {
    return <View>
      <Text>No favourite meals found. Start adding some!</Text>
    </View>
  }
  return (
    <View>
      <FlatList data={favouriteMeals} renderItem={renderFavouriteMeal} keyExtractor={(item) => item.id} />
    </View>
  )
}

export default FavouriteScreen