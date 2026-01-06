import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { css } from 'react-native-reanimated'

export default function App () {

    const router = useRouter()
    

  return (

    <SafeAreaView style={{gap:10 ,flex:1, justifyContent:"center" ,backgroundColor:'pink'}}>
      <View style={{backgroundColor:'white', gap: 10,borderRadius:20}}>
    <Text style={{textAlign:'center',fontSize:35,padding:10}}>index</Text>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส 1 ' onPress={() => router.navigate("/cal")} color='red'/>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส 2 ' onPress={() => router.navigate("/Cal2")} color='green'/>
      </View>
    </SafeAreaView>

  )
}