import React from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'

const GoalItem = ({itemData, deleteGoalHandler}) => {

  return (
   
    <View style={styles.goalItem}>
         <Pressable 
         android_ripple={{color:'#210644'}}
         onPress={()=>deleteGoalHandler(itemData.item.id)}>
    <Text style={styles.goalText}>{itemData.item.text}</Text>
    </Pressable>
    </View> 

  )
}

export default GoalItem

const styles = StyleSheet.create({
    goalItem:{
      margin:8,
      borderRadius:6,
      backgroundColor:'#5e0acc',
    },
    goalText:{
      color:'white',
      padding:8,
    }
  });
  