import { View, Text, StyleSheet,Alert } from 'react-native'
import React from 'react'
import OutlinedButton from './UI/OutlinedButton'
import { Colors } from '../constants/colors'
import { getCurrentPositionAsync, useForegroundPermissions, PermissionStatus } from 'expo-location'
import { useNavigation } from '@react-navigation/native'

const LocationPicker = ({onLocationPicked}) => {
    const [locationPermissionInformation, requestPermission] = useForegroundPermissions()
    const navigation = useNavigation();

    const verifyPermissions = async () => {
        if (locationPermissionInformation.status === PermissionStatus.UNDETERMINED) {
            const permissionResponse = await requestPermission();
            return permissionResponse.granted;
        }
        if (locationPermissionInformation.status === PermissionStatus.DENIED) {
            Alert.alert('Insufficient Permissions!', 'You need to grant location permissions to use this app.');
            return false;
        }
        return true;
    }

    const getLocationHandler = async () => {
        const hasPermission = await verifyPermissions();
        if (!hasPermission) {
            return;
        }
        try {
            console.log('Getting location...');
       const location = await getCurrentPositionAsync();
       console.log('location',location)
       onLocationPicked(location);
        }catch (error) {
            Alert.alert('Could not get location!', 'Please try again later or pick a location on the map.');
            console.log(error);
        }
    }

    const pickOnMapHandler = () => {        
        navigation.navigate('Map');
    }
  return (
    <View>
        <View style={styles.mapPreview}>
            <Text>No map preview available.</Text>
        </View>
      <View style={styles.actions}>
        <OutlinedButton onPress={getLocationHandler} 
        
        icon='location-outline'>Locate User</OutlinedButton>
        <OutlinedButton onPress={pickOnMapHandler} icon='map'>Pick on Map</OutlinedButton>
      </View>
    </View>
  )
}

export default LocationPicker


const styles = StyleSheet.create({
    mapPreview: {
        width: '100%',
        height: 200,
        marginVertical: 8,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary100,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        gap: 8,
        marginTop: 5,
    },
});