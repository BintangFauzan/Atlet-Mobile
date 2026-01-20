import { Alert, DrawerLayoutAndroid, SafeAreaView, StyleSheet, Text, View } from "react-native";
import HeaderAdmin from "../component/HeaderAdmin";
import { useRef } from "react";
import NavigationView from "../component/NavigationView";

export default function PelatihScreenAdmin({}){
     const drawer = useRef(null)
     const handleMenuPress = () => {
    drawer.current.openDrawer();
  };
    const navigation = () => <NavigationView drawerRef={drawer} />;
    return(
        <>
           <View style={style.container}>
            <Text>Halaman pelatih</Text>
           </View>
        </>
    )
}
const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  title:{
    fontSize: 22,
    fontWeight: 'bold'
  }
});
