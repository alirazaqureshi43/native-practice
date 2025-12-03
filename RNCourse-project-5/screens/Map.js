import MapView , { Marker } from 'react-native-maps'
import { StyleSheet } from 'react-native'
import { useState } from 'react'

const Map = () => {

    const [selectedLocation, setSelectedLocation] = useState(null);

    const handleSelectLocation = (event) => {
        const lat = event.nativeEvent.coordinate.latitude;
        const lng = event.nativeEvent.coordinate.longitude;
        setSelectedLocation({lat, lng});
    }
  return (
    <MapView 
    style={styles.map} 
    onPress={handleSelectLocation}
    initialRegion={{latitude: 37.7749, longitude: -122.4194, latitudeDelta: 0.01, longitudeDelta: 0.01}}>
      {
        selectedLocation && <Marker coordinate={{latitude: selectedLocation.lat, longitude: selectedLocation.lng}} 
        title='Picked Location' description='Picked Location description' />
      }
      
    </MapView>
  )
}

export default Map

const styles = StyleSheet.create({
    map: {
        flex: 1,
    },
});