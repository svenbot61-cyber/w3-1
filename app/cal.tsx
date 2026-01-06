import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { css } from 'react-native-reanimated'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function cal () {
    const router = useRouter()
    const [side, setSide] = useState(0) 
    const [area, setArea] = useState(0)

    function calArea() {
        var result = side * side 
        setArea(result)
    }

  return (
    <SafeAreaView style={{gap:10 ,flex:1, justifyContent:"center" ,backgroundColor:'pink'}}>
      <View style={{backgroundColor:'white', gap: 10,borderRadius:20, padding:10}}>
       <Text style={{textAlign:'center',fontSize:25,padding:10}}> คำนวณพื้นที่เหลื่ยมจัตุรัส</Text>
        <Text style={{textAlign:'center' ,fontSize:35}}>-------------------------------------</Text>
      <Text style={{textAlign:'center' ,fontSize:20}} >ขนาดของด้าน : {side}</Text>
      <TextInput style={{borderWidth: 1,borderRadius:25 ,borderColor:'DarkGray',margin:3}} 
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))}
        /> 
      <Button title='คำนวณ wan tanaktr6gy' onPress={() => calArea()}  color='green'/>  
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} color='red'/>
      <Text style={{textAlign:'center' ,fontSize:35}}>-------------------------------------</Text>
      <Text style={{textAlign:'center' ,fontSize:35,padding:10}}>{area}</Text>
      </View>
    </SafeAreaView>
  )
}