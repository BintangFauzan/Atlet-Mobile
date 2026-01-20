import {
  SafeAreaView,
  TouchableOpacity,
  View,
  DrawerLayoutAndroid,
  Text,
} from "react-native";
import { StyleSheet } from "react-native";
import LogoutButton from "../AllCompenent/LogoutButton";
import { Ionicons } from "@expo/vector-icons";
import HeaderAdmin from "./component/HeaderAdmin";
import CardComponent from "./component/CardComponent";
import { useContext, useEffect, useRef, useState } from "react";
import NavigationView from "./component/NavigationView";
import { TimContext } from "./context/TimContext";
import ModalDialog from "./component/ModalDialog";
import FormInputTim from "./component/FormInputTim";
import DeleteTimForm from "./component/DeleteTimForm";

export default function AdminScreen({ title }) {
  const {
    handleOpenModalInput,
    openModal,
    handleCloseModalInput,
    data,
    openModalHapus,
    id,
  } = useContext(TimContext);
  const drawer = useRef(null);
  const [isDrawerReady, setIsDrawerReady] = useState(false);

  useEffect(() => {
    // Workaround for a potential race condition in DrawerLayoutAndroid
    const timer = setTimeout(() => {
      setIsDrawerReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleMenuPress = () => {
    drawer.current.openDrawer();
  };

  // Only render the NavigationView when the drawer is ready
  const renderDrawer = () => (isDrawerReady ? <NavigationView drawerRef={drawer} /> : null);

  return (
    <SafeAreaView style={style.container}>
      <ModalDialog
        openModalInput={openModal.type !== null}
        onRequestClose={handleCloseModalInput}
        pressCloseModal={handleCloseModalInput}
      >
        {openModal.type === "inputTim" && (
          <FormInputTim pressCloseModal={handleCloseModalInput} />
        )}
        {openModal.type === "modalHapus" && <DeleteTimForm />}
      </ModalDialog>
      <DrawerLayoutAndroid
        ref={drawer}
        drawerWidth={300}
        drawerPosition={"left"}
        renderNavigationView={renderDrawer}
      >
        <HeaderAdmin
          title={"Dashboard Tim"}
          onPress={handleMenuPress}
          inputPress={handleOpenModalInput}
        />
        <>
          {data.dataTim.map((tim) => (
            <CardComponent
              key={tim.id}
              title={tim.nama_tim}
              subtitle={tim.pelatih.nama}
              items={tim.daftar_atlet} // Kirim array atlet
              onEdit={() => console.log("Edit", tim.id)}
              onDelete={() => openModalHapus(tim.id)}
            />
          ))}
        </>
      </DrawerLayoutAndroid>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
});
