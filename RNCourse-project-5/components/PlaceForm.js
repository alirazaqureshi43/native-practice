import { View, Text, TextInput, Button, ScrollView, StyleSheet   } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../constants/colors';
import ImagePicker from './ImagePicker';
import LocationPicker from './LocationPicker';
import Place from '../models/place';
import { useNavigation } from '@react-navigation/native';
import { insertPlace } from '../util/database';

const PlaceForm = ({onCreatePlace}) => {
  const [title, setTitle] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);

  const navigation = useNavigation();

  const savePlaceHandler = async () => {
      // const placeData = new Place(title, image,"Random Address",{latitude:4443,longitude:4443});
        const placeData = {
          title: "test",
          imageUri: "file:///path/to/file.jpeg",
          address: "Random Address",
          location: { latitude: 44.43, longitude: -73.59 } // realistic
        };
        await insertPlace(placeData);
    // onCreatePlace(placeData);
    // navigation.navigate('AllPlaces',{places:[placeData]});
  }
  return (
    <ScrollView style={styles.form}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} placeholder='Your place name' value={title} onChangeText={setTitle} />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Image</Text>
        <ImagePicker onImageTaken={setImage} />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Location</Text>
        <LocationPicker onLocationPicked={setLocation} />
      </View>
      <Button title='Save Place' style={styles.button} onPress={savePlaceHandler} />
    </ScrollView>
  )
}

export default PlaceForm

const styles = StyleSheet.create({
  form: {
    flex: 1,
    padding: 24,
  },
  inputContainer: {
    marginVertical: 8,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
    color: Colors.primary500,
  },
  input: {
    marginVertical: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    fontSize: 16,
    borderBottomColor: Colors.primary700,
    borderBottomWidth: 2,
    backgroundColor: Colors.primary100,
    borderRadius: 6,
    color: Colors.primary700,
  },
  button: {
    marginTop: 16,
  },
  buttonText: {
    color: Colors.primary500,
    textAlign: 'center',
  },
});