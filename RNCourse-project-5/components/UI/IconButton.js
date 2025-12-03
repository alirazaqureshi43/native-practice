import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

const IconButton = ({icon, size, color, onPress}) => {
  return (
    <Pressable onPress={onPress} style={(({pressed})=>[styles.button, pressed && styles.pressed])} android_ripple={{color:'#ccc'}}  >
      <Ionicons name={icon} size={size} color={color}/>
    </Pressable>
  )
}

export default IconButton


const styles = StyleSheet.create({
    button: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pressed: {
        opacity: 0.7,
    },
});