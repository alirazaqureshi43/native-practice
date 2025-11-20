import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { MEALS, CATEGORIES } from '../data/dummy-data';
import MealItem from '../components/MealItem';

const MealsOverviewScreen = ({route, navigation}) => {
    const catId = route.params.categoryId;

    const displayedMeals = MEALS.filter((mealItem) => mealItem.categoryIds.indexOf(catId) >= 0);

    useEffect(() => {
        const category = CATEGORIES.find((category) => category.id === catId);
        navigation.setOptions({
            title: category.title,
        });
    }, [catId, navigation]);
    
    function renderMealItem(itemData ){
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


  return (
    <View style={styles.container}>
   <FlatList data={displayedMeals} renderItem={renderMealItem} keyExtractor={(item) => item.id} />
    </View>
  )
}

export default MealsOverviewScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:16,
  },
})