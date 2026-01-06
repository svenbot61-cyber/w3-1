import { View, Text, Button, TextInput } from 'react-native'
import { useRouter } from 'expo-router'
import { css } from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import React from 'react'
import { Colors } from '@/constants/theme'
import { green } from 'react-native-reanimated/lib/typescript/Colors'


export default function Cal2 () {

    const router = useRouter()
    const [inn, setInn] = useState(0) 
    const [side, setSide] = useState(0)

    function calArea() {
        var result = inn * 2.54
        setSide(result)
    }

  return (
      <SafeAreaView style={{gap:10 ,flex:1, justifyContent:"center" ,backgroundColor:'pink'}}>
        <View style={{backgroundColor:'white', gap: 10,borderRadius:20, padding:10}}>
        <Text style={{textAlign:'center',fontSize:25,padding:10}}>คำนวณพื้นที่เหลื่ยมจัตุรัส</Text>
        <Text style={{textAlign:'center' ,fontSize:35}}>-------------------------------------</Text>
      <Text style={{textAlign:'center' ,fontSize:20}}> นิ้วเป็นเซนติเมตร {inn}</Text>
      <TextInput style={{borderWidth: 1,borderRadius:25 ,borderColor:'DarkGray',margin:3}} 
        placeholder='กรอกขนาดของด้าน'
        onChangeText={(e) => setInn(Number(e))}/> 
      <Button title='คำนวณ' onPress={() => calArea()} color='green'/>  
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} color='red'/>
        <Text style={{textAlign:'center' ,fontSize:35}}>-------------------------------------</Text>
        <Text style={{textAlign:'center' ,fontSize:35,padding:10}}>{side}</Text>
        </View>
    </SafeAreaView>
  )
}