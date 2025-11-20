import { View, Text, StyleSheet } from 'react-native'

const List = ({data}) => {
  return (

    <View style={styles.listContainer}>
      {data.map((dataPoint) => (
        <Text key={dataPoint} style={styles.listItem}>{dataPoint}</Text>
      ))}
    </View>
  )
}

export default List

const styles = StyleSheet.create({
  listContainer:{
    maxWidth: '80%',
    alignSelf: 'center',
  },
  listItem:{
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    backgroundColor: '#ccc',
    textAlign: 'center',
  },
});