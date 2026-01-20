import { useContext, useState } from "react";
import { Alert, SafeAreaView, Text, TextInput, TouchableOpacity, View } from "react-native"
import { StyleSheet } from 'react-native'; 
import ApiClient from "../api/ApiClient"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from "../navigation/AuthContext";

export default function LoginScreen({}){
   
    const {SubmitLogin, setFormLogin, formLogin, loading,errorMessage} = useContext(AuthContext)
    
    const handleLoginPress = async () => {
        try{
            await SubmitLogin()
        }catch(err){
            Alert.alert("Login Gagal ", errorMessage)
        }
    }

    console.log("Form:", formLogin)

   

    return(
        <>
           <SafeAreaView style={style.safeArea}>
            <View style={style.container}>
                <Text style={style.title}>Selamat datang</Text>
                <Text style={style.subtitle}>Silahkan login</Text>
                <TextInput placeholder="Masukan Email Anda" autoCapitalize="none" keyboardType="email-address" style={style.input} onChangeText={(e) => setFormLogin({...formLogin, email:e}) }/>
                <TextInput placeholder="Masukan Passowrd Anda" secureTextEntry={true} autoCapitalize="none" style={style.input} onChangeText={(e) => setFormLogin({...formLogin, password:e})}/>

                 {/* <TouchableOpacity style={style.button} onPress={() => navigation.reset({index: 0, routes: [{name: "Home"}]})}> */}

                <TouchableOpacity style={style.button} onPress={handleLoginPress} disabled={loading}>
                    <Text style={style.buttonText}>{loading ? 'Memuat' : 'Login'}</Text>
                </TouchableOpacity>
            </View>
           </SafeAreaView>
        </>
    )
}

const style = StyleSheet.create({
   safeArea:{
    flex: 1,
    backgroundColor: '#f5f5f5'
   },
   container:{
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20
   },
   title:{
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10
   },
   subtitle:{
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40
   },
   input:{
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd'
   },
   button:{
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
   },
   buttonText:{
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
   },
   footer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30
   },
   footerText:{
    color: '#007bff',
    fontSize: 14
   }
})