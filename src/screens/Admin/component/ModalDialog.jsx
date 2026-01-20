import { useContext, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { TimContext } from "../context/TimContext";

export default function ModalDialog({openModalInput, onRequestClose, pressCloseModal,children}){
    // const{openModalInput, setOpenModalInput} = useContext(TimContext)
    return(
        <>
           <Modal
      animationType="fade" // Fade biasanya terasa lebih halus untuk form
      transparent={true}
      visible={openModalInput}
      onRequestClose={pressCloseModal}
    >
      <View style={styles.centeredView}>
        {/* Overlay gelap di belakang modal */}
        <View style={styles.overlay} /> 

        <View style={styles.modalView}>
          {children}
        </View>
      </View>
    </Modal>
        </>
    )
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, // Agar modal tidak menempel ke pinggir layar
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', // Membuat background jadi gelap transparan
  },
  modalView: {
    width: '100%', // Modal memenuhi lebar layar (dikurangi padding centeredView)
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    elevation: 10,
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center'
  },
  formContainer: {
    maxHeight: 400, // Agar jika inputan banyak, bisa di-scroll
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
    fontSize: 16,
    color: '#333'
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    gap: 10 // Jarak antar tombol
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    minWidth: 100,
  },
  buttonClose: {
    backgroundColor: '#bdc3c7',
  },
  buttonSave: {
    backgroundColor: '#2ecc71',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});