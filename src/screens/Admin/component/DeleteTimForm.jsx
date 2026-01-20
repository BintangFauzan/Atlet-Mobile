import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TimContext } from "../context/TimContext";

export default function DeleteTimForm(){
    const {closeModalHapus, submitHapusTim} = useContext(TimContext)
    return(
        <>
        <View style={styles.deleteContainer}>
            <View style={styles.iconCircle}>
                <Ionicons name="trash-outline" size={50} color={"#e74c3c"}/>
            </View>
            <Text style={styles.deleteTitle}>Apakah anda yakin?</Text>
            <View style={styles.deleteActionButtons}>
                <TouchableOpacity style={[styles.btnAction, styles.btnCancel]}
                onPress={closeModalHapus}
                ><Text style={styles.textCancel}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.btnAction, styles.btnConfirm]}
                    onPress={submitHapusTim}
                >
                    <Text style={styles.textConfirm}>Hapus</Text>
                </TouchableOpacity>
                
            </View>
        </View>
        </>
    )
}
const styles = StyleSheet.create({

  deleteContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fdecea', // Merah sangat muda
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  deleteTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  deleteSubTitle: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
    marginBottom: 30,
  },
  deleteActionButtons: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  btnAction: {
    flex: 1, // Agar kedua tombol punya lebar yang sama
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnCancel: {
    backgroundColor: '#ecf0f1',
  },
  btnConfirm: {
    backgroundColor: '#e74c3c', // Warna merah tegas
  },
  textCancel: {
    color: '#7f8c8d',
    fontWeight: '600',
  },
  textConfirm: {
    color: 'white',
    fontWeight: 'bold',
  },
});