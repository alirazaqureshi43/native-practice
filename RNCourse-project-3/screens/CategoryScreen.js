import { FlatList } from 'react-native';
import { CATEGORIES } from '../data/dummy-data';
import { View, Text } from 'react-native'
import CategoryGridTile from '../components/CategoryGridTile';


export default function CategoryScreen({navigation}) {

  function renderCategoryItem(itemData){
    function pressHandler(){
      navigation.navigate('MealsOverview',{
        categoryId: itemData.item.id
      });
    }
    return <CategoryGridTile title={itemData.item.title} color={itemData.item.color} onPress={pressHandler} />
  } 
  return (
    <View>
   <FlatList data={CATEGORIES} renderItem={renderCategoryItem} keyExtractor={(item) => item.id} numColumns={2}/>
   </View>
  )
}