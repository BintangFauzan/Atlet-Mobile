import { useContext } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { AuthContext } from "../../navigation/AuthContext";

export default function LogoutButton(){
    const {submitLogout} = useContext(AuthContext)
    return(
        <TouchableOpacity style={style.logoutButton} onPress={submitLogout}>
            <Text style={style.textButton}>Logout</Text>
        </TouchableOpacity>
    )
}
const style = StyleSheet.create({
     logoutButton:{
        backgroundColor: '#ff4757', // Warna merah cerah
        borderRadius: 10,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 'auto',
        marginBottom: 20,
        elevation: 2, // Memberikan sedikit efek bayangan
    },
    textButton: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16
    }
})