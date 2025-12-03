import { StyleSheet, Text, View, Image, ScrollView, Pressable } from 'react-native'
import { MEALS } from '../data/dummy-data';
import MealDetail from '../components/MealDetail';
import List from '../components/List';
import { useContext, useLayoutEffect } from 'react';
import IconButton from '../components/IconButton';
import { FavouriteContext } from '../store/favourite-context';
const MealDetailScreen = ({route, navigation}) => {
   
    const mealId = route.params.mealId;
    const favouriteMealContext = useContext(FavouriteContext);
    const isMealFavourite = favouriteMealContext.ids.includes(mealId);

    const selectedMeal = MEALS.find((meal) => meal.id === mealId);

    function headerButtonPressHandler(){
        if (isMealFavourite) {
            favouriteMealContext.removeFavourite(mealId);
        } else {
            favouriteMealContext.addFavourite(mealId);
        }
    }

    useLayoutEffect(()=>{
        navigation.setOptions({
            title: selectedMeal.title,
                headerRight: () => <IconButton icon={isMealFavourite ? 'star' : 'star-outline'} onPress={headerButtonPressHandler} />
        })
    },[navigation])

  return (
    <ScrollView style={styles.rootScreen}>
        <Image source={{uri: selectedMeal.imageUrl}} style={styles.image} />
        <Text style={styles.title}>{selectedMeal.title}</Text>
    <MealDetail duration={selectedMeal.duration} 
    complexity={selectedMeal.complexity}
     affordability={selectedMeal.affordability} textStyle={styles.detailText} />
     <View style={styles.listContainer}>
     <View style={styles.subtitleContainer}>
     <Text style={styles.subtitle}>Ingredients</Text></View>
     <List data={selectedMeal.ingredients} />
    <View style={styles.subtitleContainer}>
    <Text style={styles.subtitle}>Steps</Text></View>
    <List data={selectedMeal.steps} />
    </View>
  </ScrollView>
);
};

export default MealDetailScreen;

const styles = StyleSheet.create({
    image:{
        width: '100%',
        height: 350,
    },
    rootScreen:{
        marginBottom: 32,
    },
    title:{
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        margin: 8,
    },
    detailText:{
        fontSize: 16,
        textAlign: 'center',
        margin: 8,
    },
    subtitle:{
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    subtitleContainer:{
        padding: 6,
        borderBottomColor: '#333',
        borderBottomWidth: 1,
        margin: 8,
    },
    listContainer:{
        maxWidth: '80%',
        alignSelf: 'center',
    },
});