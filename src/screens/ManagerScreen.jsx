import { useContext } from "react";
import { Button, SafeAreaView, Text, View } from "react-native"
import { StyleSheet } from 'react-native'; 
import { AuthContext } from "../navigation/AuthContext";
import LogoutButton from "./AllCompenent/LogoutButton";

export default function ManagerScreen({}){
    const {submitLogout} = useContext(AuthContext)
    return(
        <>
           <SafeAreaView style={style.container}>
             <View>
                <Text>Ini adalah home screen</Text>
                <LogoutButton/>
            </View>
           </SafeAreaView>
        </>
    )
}

const style = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    logoutButton:{
        alignItems: 'center',
        padding: 10,
        borderColor: 'red',
        borderBottomWidth: 1,
        marginTop: 'auto',
        marginBottom: 20

    }
})