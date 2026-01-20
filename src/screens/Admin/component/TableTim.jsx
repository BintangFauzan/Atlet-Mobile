import { StyleSheet } from "react-native";
import { DataTable } from "react-native-paper";

export default function TableTim(){
    return(
        <>
            <DataTable style={style.containerTable}>
                <DataTable.Header style={style.tableHeader}>
                    <DataTable.Title>Nama Tim</DataTable.Title>
                    <DataTable.Title>Pelatih</DataTable.Title>
                    <DataTable.Title>Jml Anggota</DataTable.Title>
                    <DataTable.Title>Aksi</DataTable.Title>
                </DataTable.Header>
            </DataTable>
        </>
    )
}

const style = StyleSheet.create({
      containerTable:{
        padding:15,
        marginTop:20
     },
     tableHeader:{
        backgroundColor:  '#DCDCDC'
     }
})