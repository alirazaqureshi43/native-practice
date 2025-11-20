import { View, StyleSheet, TextInput, Alert, useWindowDimensions } from 'react-native'
import PrimaryButton from '../components/ui/PrimaryButton'
import { useState } from 'react'
import Colors from '../constants/color'
import Title from '../components/ui/Title'
import Card from '../components/ui/Card'
import InstructionText from '../components/ui/InstructionText'

const StartGameScreen = ({onPickNumber}) => {
  const [enteredNumber, setEnteredNumber] = useState('')
  const {width, height} = useWindowDimensions();
  const marginTopDistance = height < 450 ? 30 : 100;

  const numberInputHandler = (enteredText)=>{
    setEnteredNumber(enteredText)
  }

  const resetInputHandler = () =>{
    setEnteredNumber('')
  }

  const confirmInputHandler = ()=>{
    const chosenNumber = parseInt(enteredNumber)
    if(isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber >= 99){
      Alert.alert(
        'Invalid Number!',
        'Number has to be between 1 to 99',
        [{text:'Okay', style:'destructive', onPress:resetInputHandler}]
      )
      return
    }
    onPickNumber(chosenNumber)
  }

  return (
    <View style={[styles.rootScreen, {marginTop:marginTopDistance}]}>
      <Title>Guess My Number</Title>
   <Card>
    <InstructionText>Enter a Number</InstructionText>
    <TextInput style={styles.numberInput} 
    value={enteredNumber}
    onChangeText={numberInputHandler}
    maxLength={2} keyboardType="number-pad"/>
    <View style={styles.buttonsContainer}>
      <View style={styles.buttonContainer}>
      <PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
      </View>
      <View style={styles.buttonContainer}>
      <PrimaryButton onPress={confirmInputHandler}>Confirm</PrimaryButton>
      </View>   
    </View>
    </Card>
   </View>
   
  )
}

export default StartGameScreen
 
const styles = StyleSheet.create({
  rootScreen:{
    flex:1,
    alignItems:'center',
  },
  numberInput:{
    height:60,
    width:50,
    textAlign:'center',
    fontSize:32,
    borderBottomColor:Colors.accent500,
    borderBottomWidth:2,
    color:Colors.accent500,
    marginVertical:8,
    fontWeight:'bold',

  },
  buttonsContainer:{
    flexDirection:'row'
  },
  buttonContainer:{
    flex:1,
  },

})