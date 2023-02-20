import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import DropDownPicker from 'react-native-dropdown-picker';
import { useRouter } from "expo-router";

const jobentry = () => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);
  const [data, setData] = useState([
    {
      "label": "Construction Worker",
      "value": "constructionworker"
    },
    {
      "label": "No Employement",
      "value": "noemployement"
    },
    {
      "label": "Farmer",
      "value": "farmer"
    },
    {
      "label": "School Peon",
      "value": "schoolpeon"
    },
    {
      "label": "Janitor",
      "value": "janitor"
    }
  ])
  return (
    <View style={{ width: '100%', height: '100%' }}>
      <Text style={{ padding: 20, alignSelf: 'center', marginTop: '30%', fontSize: 28 }}>Select Your Job Type</Text>
      <DropDownPicker
        open={open}
        value={value}
        items={data}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setData}
        placeholder='Select Your Job Type'
        dropDownDirection='DEFAULT'
        style={{ marginTop: '70%', width: '90%', alignSelf: 'center' }}
      />
      <Text>{value}</Text>
    </View>
  )
}

export default jobentry