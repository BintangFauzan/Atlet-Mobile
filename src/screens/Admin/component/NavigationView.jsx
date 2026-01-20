import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, Button } from 'react-native'; 
import LogoutButton from "../../AllCompenent/LogoutButton";
import { useNavigation } from "@react-navigation/native";

export default function NavigationView({ drawerRef }){
    const navigation = useNavigation();

    const handleNavigate = (screenName) => {
        navigation.navigate(screenName);
        drawerRef.current.closeDrawer();
    }

    return(
        <>
            <SafeAreaView style={[styles.container, styles.navigationConteiner]}>
                <Text style={{paddingVertical: 20, fontWeight: 'bold', fontSize: 18}}>Menu Admin</Text>
                <Button title="Dashboard Tim" onPress={() => handleNavigate('AdminHome')}/>
                <Button title="Data Pelatih" onPress={() => handleNavigate('PelatihScreen')}/>
                <LogoutButton/>
            </SafeAreaView>
        </>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal: 16
    },
    navigationConteiner:{
        backgroundColor: '#ecf0f1'
    }
})