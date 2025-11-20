import { Pressable, StyleSheet, Text, View, Platform } from 'react-native'
import React from 'react'

const CategoryGridTile = ({title, color, onPress}) => {
  return (
    <View style={styles.gridItem}>
        <Pressable style={styles.button} android_ripple={{color: '#ccc'}} onPress={onPress}>
            <View style={[styles.innerContainer,{backgroundColor: color}]}>
      <Text style={styles.title}>{title}</Text>
      </View>
      </Pressable>
    </View>
  )
}

export default CategoryGridTile

const styles = StyleSheet.create({
  gridItem:{
    flex:1,
    margin:16,
    height:150,
    borderRadius:8,
    elevation:4,
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 6,
    shadowOpacity: 0.25,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
  },
  button:{
    flex:1,
  },
  innerContainer:{
    flex:1,
    padding:16,
    borderRadius:8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title:{
    fontSize:18,
    fontWeight: 'bold',
  },
 })