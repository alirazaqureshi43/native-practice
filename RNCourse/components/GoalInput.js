import React, { useState } from 'react'
import { Button, StyleSheet, TextInput, View, Modal, Image } from 'react-native'

const GoalInput = ({addGoalHandler, isModalVisible, setIsModalVisible}) => {

    const [enteredGoalText, setEnteredGoalText] = useState('');
    
    function onAddGoalHandler(){
        addGoalHandler(enteredGoalText);
        setEnteredGoalText('');
        setIsModalVisible(false);
    }

  return (
    <Modal visible={isModalVisible} animationType='slide'>  
    <View style={styles.inputContainer} >
        <Image source={require('../assets/images/goal.png')} style={styles.image}/>
      <TextInput placeholder='Search' value={enteredGoalText} onChangeText={(text)=>setEnteredGoalText(text)} style={styles.textInput}/>
     <View style={styles.buttonContainer} >
        <View style={styles.button}>
      <Button title='Tap me' onPress={onAddGoalHandler} color='#b180f0'/>
      </View>
      <View style={styles.button}>
      <Button title='Cancel' onPress={()=>setIsModalVisible(false)} color='#f31282' />
      </View>
      </View>
     </View>
     </Modal>
  )
}

export default GoalInput

const styles = StyleSheet.create({
    inputContainer:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        padding:16,
        backgroundColor:'#311b6b',
    },
    textInput:{
      borderWidth:1,
      borderColor:'#ccc',
      padding:16,
      borderRadius:5,
      width:'100%',
      color:'#120438',
      backgroundColor:'#e4d0ff',
      fontSize:16,
    },
    buttonContainer:{
      flexDirection:'row',
      justifyContent:'space-between',
      marginTop:10,
    },
    button:{
      width:'30%',
      marginHorizontal:8,
    },
    image:{
      width:100,
      height:100,
      marginBottom:10,
    },
  });