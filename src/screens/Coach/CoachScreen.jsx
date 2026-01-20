import { SafeAreaView, Text, View } from "react-native";
import { StyleSheet } from 'react-native'; 

export default function CoachScreen(){
    return(
        <SafeAreaView style={style.container}>
            <View>
                <Text>Ini Adalah Coach Screen</Text>
            </View>
        </SafeAreaView>
    )
}

const style = StyleSheet.create({
     container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
     }
})