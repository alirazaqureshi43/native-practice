import React, { useEffect, useState } from 'react'
import PlacesList from '../components/PlacesList'
import { useIsFocused, useRoute } from '@react-navigation/native'

const AllPlaces = () => {
  const [loadedPlaces, setLoadedPlaces] = useState([]);
  const route = useRoute();
  const places = route.params?.places;
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && places) {
      setLoadedPlaces(prevPlaces => [...prevPlaces, ...places]);
    }
  }, [isFocused, places]);


  return (
           <PlacesList places={loadedPlaces}/>
  )
}

export default AllPlaces
