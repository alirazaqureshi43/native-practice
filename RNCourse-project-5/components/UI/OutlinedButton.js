import { View, Text, StyleSheet } from 'react-native'
import { Pressable } from 'react-native'
import { Colors } from '../../constants/colors'
import { Ionicons } from '@expo/vector-icons'

const OutlinedButton = ({children, onPress, icon}) => {

  return (
    <View>
      <Pressable onPress={onPress} style={(({pressed})=>[styles.button, pressed && styles.pressed])} android_ripple={{color:'#ccc'}}  >
     <Ionicons name={icon} size={18} color={Colors.primary700}/>
      <Text style={styles.buttonText}>{children}</Text>
    </Pressable>
    </View>
  )
}

export default OutlinedButton

const styles = StyleSheet.create({
    button: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary700,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: {
        color: Colors.primary700,
        textAlign: 'center',
    },
    pressed: {
        opacity: 0.7,
    },
});