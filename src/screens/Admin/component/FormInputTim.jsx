import { useContext } from "react"
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import { TimContext } from "../context/TimContext"
import { Picker } from "@react-native-picker/picker"

export default function FormInputTim({pressCloseModal}){
  const {formInputTim, setFormTim, data, submitTambahTim} = useContext(TimContext)
  console.log("Form tambah tim", formInputTim)
    return(
        <>
        <Text style={styles.titleText}>Tambah Data Tim</Text>
        <ScrollView style={styles.formContainer}>
                    {/* Contoh Input 1 */}
                    <Text style={styles.label}>Nama Tim</Text>
                    <TextInput 
                      style={styles.input} 
                      placeholder="Masukkan nama tim..."
                      placeholderTextColor="#999"
                      value={formInputTim.name}
                      onChangeText={(e) => setFormTim({...formInputTim, name:e})}
                    />
        
                    {/* Contoh Input 2 */}
                    <Text style={styles.label}>Cabor</Text>
                    <View style={styles.pickerContainer}>
                      <Picker selectedValue={formInputTim.cabor_id} onValueChange={(e) => setFormTim({...formInputTim, cabor_id:e})}>
                        <Picker.Item label="Pilih Cabor"/>
                        <Picker.Item label="Basket" value="Basket"/>
                        {data.dataCabor.map((cabor) => (
                          <Picker.Item key={cabor.id} label={cabor.nama_cabor} value={cabor.id}/>
                        ))}
                      </Picker>
                    </View>
                  </ScrollView>
        
                  <View style={styles.actionButtons}>
                    <Pressable style={[styles.button, styles.buttonClose]} onPress={pressCloseModal}>
                      <Text style={styles.textStyle}>Batal</Text>
                    </Pressable>
        
                    <Pressable style={[styles.button, styles.buttonSave]} onPress={submitTambahTim}>
                      <Text style={styles.textStyle}>Simpan</Text>
                    </Pressable>
                  </View>
        </>
    )
}
const styles = StyleSheet.create({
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
  pickerContainer: {
  width: '100%',
  backgroundColor: '#f9f9f9',
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#ddd',
  marginBottom: 20,
  justifyContent: 'center', // Agar teks picker di tengah secara vertikal
},
titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center'
  },
})