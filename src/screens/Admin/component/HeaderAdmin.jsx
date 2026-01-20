import {  Text, TouchableOpacity, View } from "react-native";
import { StyleSheet } from 'react-native'; 
import { Ionicons } from '@expo/vector-icons';

export default function HeaderAdmin({title, onPress, inputPress}){
    
    return(
        <>
              <View style={style.headerContainer}>
                    {/* Tombol menu kiri*/}
                    <TouchableOpacity onPress={onPress}>
                        <Ionicons name="menu" size={28} color={"white"} />
                    </TouchableOpacity>
                    <Text style={style.headerTitle}>{title}</Text>
                    {/* Tombol kanan */}
                    <TouchableOpacity onPress={inputPress}>
                        <Ionicons name="add" size={30} color={"white"} />
                    </TouchableOpacity>
                    </View>
        </>
    )
}

const style = StyleSheet.create({
     headerContainer:{
        backgroundColor:"#2c3e50",
        height: 100,
        paddingTop:40,
        flexDirection: 'row',
        alignItems:'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2
     },
     headerTitle:{
        color: 'white',
        fontSize:20,
        fontWeight: 'bold'
     }
})