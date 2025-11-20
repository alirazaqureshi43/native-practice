import { StyleSheet, Text, View } from 'react-native'

const MealDetail = ({duration,complexity,affordability,style,textStyle}) => {
  return (
    <View style={[styles.details,style]}>
      <Text style={[styles.detailItem,textStyle]}>{duration}</Text>
      <Text style={[styles.detailItem,textStyle]}>{complexity}</Text>
      <Text style={[styles.detailItem,textStyle]}>{affordability}</Text>
    </View>
  )
}

export default MealDetail

const styles = StyleSheet.create({
  details:{
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    padding:8,
  },
  detailItem:{
    marginHorizontal:4,
    fontSize:12,
  },
})