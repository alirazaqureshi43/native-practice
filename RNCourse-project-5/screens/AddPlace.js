import React from 'react'
import PlaceForm from '../components/PlaceForm'
import { useState } from 'react'

const AddPlace = () => {
  const [pickedLocation, setPickedLocation] = useState(null);
  
  const onCreatePlace = (placeData) => {
    setPickedLocation(placeData.location);
  }
  return (
   <PlaceForm onCreatePlace={onCreatePlace}/>
  )
}

export default AddPlace