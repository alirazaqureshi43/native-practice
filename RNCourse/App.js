import { useState } from 'react';
import { StyleSheet,View, FlatList, Button } from 'react-native';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);


  function addGoalHandler(enteredGoalText){
    setCourseGoals( currentGoals => [...currentGoals, {text:enteredGoalText, id:Math.random().toString()}]);
  }

  function deleteGoalHandler(id){
    setCourseGoals( currentGoals => currentGoals.filter((goal)=>goal.id !== id));
  }

  return (
    <>
    <StatusBar style='auto' />
    <View style={styles.appContainer}>
      <Button title='Add Goal' onPress={()=>setIsModalVisible(true)}/>
      <GoalInput addGoalHandler={addGoalHandler} isModalVisible={isModalVisible} setIsModalVisible={setIsModalVisible}/>
     <View style={styles.goalContainer}>
      <FlatList data={courseGoals} renderItem={(itemData)=>
        <GoalItem itemData={itemData} deleteGoalHandler={deleteGoalHandler}/>}
       keyExtractor={(item,index)=> {return item.id;}} />
     </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer:{
    flex:1,
    paddingHorizontal:16,
    paddingTop:50,
  },
  goalContainer:{
    flex:6,
  },
});
