import { Text, View, StyleSheet } from 'react-native'
import Colors from '../../constants/color'

const GuessLogItem = ({roundNumber, guess}) => {
  return (
    <View style={styles.listItem}>
      <Text style={styles.itemText}>#{roundNumber}</Text>
      <Text style={styles.itemText}>Opponent's Guess: <Text style={styles.guessText}>{guess}</Text></Text>
    </View>
  )
}
export default GuessLogItem

const styles = StyleSheet.create({
  listItem: {
    borderColor: Colors.primary800,
    borderWidth: 1,
    borderRadius: 40,
    padding: 12,
    marginVertical: 8,
    backgroundColor: Colors.accent500,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    elevation: 4,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
  },
  itemText: {
    // color: Colors.accent500,
    fontSize: 16,
  },
  guessText: {
    color: Colors.primary500,
    fontSize: 16,
  },
})