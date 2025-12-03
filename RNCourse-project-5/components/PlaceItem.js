import { View, Text, Image, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Colors } from '../constants/colors'

const PlaceItem = ({place,onSelect}) => {
  return (
    <Pressable onPress={onSelect} style={styles.item} >
      <Image source={{uri:place.imageUri}} style={styles.image}/>
      <View style={styles.info}>
      <Text style={styles.title}>{place.title}</Text>
      <Text style={styles.address}>{place.address}</Text>
    </View>
    </Pressable>
    
  )
}

export default PlaceItem

const styles = StyleSheet.create({
    image: {
        width: 100,
        height: 100,
        borderRadius: 10,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: Colors.primary500,
        margin: 12,
        borderRadius: 10,
    },
    info: {
        marginLeft: 12,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18,
        color: Colors.gray700,
    },
    address: {
        fontSize: 12,
        color: Colors.gray700,
    },
}); 