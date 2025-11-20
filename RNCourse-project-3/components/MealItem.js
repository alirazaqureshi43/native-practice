import { View, Text, Pressable, Image, StyleSheet, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import MealDetail from './MealDetail'
const MealItem = ({title,imageUrl,affordability,complexity,duration,id,onPress}) => {
  const navigation = useNavigation();
  
  function pressHandler(){
    navigation.navigate('MealDetail',{
      mealId: id,
    });
  }
  return (
    <View style={styles.mealItem} >
    <Pressable android_ripple={{color: '#ccc'}} style={({pressed}) => pressed ? styles.buttonPressed : null} onPress={pressHandler}> 
      <View>
    <Image source={{uri: imageUrl}} style={styles.image} /> 
      <Text style={styles.title}>{title}</Text>
      </View>
     <MealDetail duration={duration} complexity={complexity} affordability={affordability} />
      </Pressable>
      </View> 
  )
}

export default MealItem

const styles = StyleSheet.create({
  mealItem:{
    margin:16,
    borderRadius:8,
    overflow:'hidden',
    backgroundColor:'white',
    elevation:4,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 6,
    shadowOpacity: 0.25,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },
  image:{
    width: '100%',
    height: 200,
  },
  title:{
    fontSize:18,
    fontWeight:'bold',
    textAlign:'center',
    margin:8,
  },
  buttonPressed:{
    opacity:0.5,
  },
})