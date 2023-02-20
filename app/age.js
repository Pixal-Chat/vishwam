import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker';
import { useRouter } from "expo-router";

const Age = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [data, setData] = useState([
    { "label": "20 to 30yrs", "value": "2030" },
    { "label": "30 to 40yrs", "value": "3040" },
    { "label": "40 to 50yrs", "value": "4050" },
    { "label": "50 to 60yrs", "value": "5060" },
    { "label": "60 to 70yrs", "value": "6070" },
    { "label": "70 to 80yrs", "value": "7080" },
    { "label": "80 to 90yrs", "value": "8090" }
  ])
  const handleNext = () => {
    router.push("/app/jobentry.js")
  }
  return (
    <View style={{ width: '100%', height: '100%' }}>
      <Text style={{ padding: 20, alignSelf: 'center', marginTop: '30%', fontSize: 28 }}>Select Your Age Group</Text>
      <DropDownPicker
        open={open}
        value={value}
        items={data}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setData}
        placeholder='Select Your Age Group'
        dropDownDirection='DEFAULT'
        style={{ marginTop: '70%', width: '90%', alignSelf: 'center' }}
      />
      <Text>{value}</Text>
      <Pressable>
        <Text>Next</Text>
      </Pressable>
    </View>
  )
}

export default Age