import { createContext, useEffect, useState } from "react";
import ApiClient from "../../../api/ApiClient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

export const TimContext = createContext()

export default function TimProvider({ children }){
   const [data, setData] = useState({
    dataTim:[],
    dataCabor:[]
   })
   const [loading, setLoading] = useState(false)
   const [openModal, setOpenModal] = useState({
    type: null,
   })
   const [refresh, setRefresh] = useState(false)
   const [formInputTim, setFormTim] = useState({
    name:"",
    cabor_id:""
   })
   const [id,setId] = useState({
    idHapus: null,
    idEdit:null
   })

   const fetchDataTim = async () => {
    setLoading(true)
    try{
        const res = await ApiClient.get('/admin/dashboard')
        const resCabor = await ApiClient.get('/manager/cabor')
        const dataCabor = resCabor.data.data.data
        const dataTim = res.data.tim
        setData({dataTim: dataTim,
            dataCabor:dataCabor
        }) // Gunakan array kosong jika data undefined
        setRefresh(false)
    }catch(err){
        console.log("Error fetch data", err)
    }finally{
        setLoading(false)
    }
   }

   useEffect(() => {
    fetchDataTim()
   }, [refresh])
   console.log(JSON.stringify(data, null, 2))

   function handleOpenModalInput(){
    setOpenModal({type: "inputTim"})
   }
   function handleCloseModalInput(){
    setOpenModal({type: null})
   }

   const submitTambahTim = async () => {
    setLoading(true)
    try{
        await ApiClient.post("/admin/team", formInputTim)
        Alert.alert("Berhasil menambahkan tim")
        setOpenModal({type: null})
        setRefresh(true)
    }catch(err){
        console.log("Error tambah tim", err)
    }finally{
        setLoading(false)
    }
   }
   function openModalHapus(id){
    setOpenModal({type: "modalHapus"})
    setId({idHapus:id})
   }
   function closeModalHapus(){
    setOpenModal({type: null})
    setId({idHapus: null})
   }
   const submitHapusTim = async () => {
    setLoading(true)
    try{
        await ApiClient.delete(`/admin/team/${id.idHapus}`)
        Alert.alert("Berhasil hapus tim")
        setOpenModal({type:null})
        setId({idHapus:null})
        setRefresh(true)
    }catch(err){
        Alert.alert("Gagal hapus tim", err)
    }finally{
        setLoading(false)
    }
   }
const ctx = {
    data,
    setData,
    fetchDataTim,
    handleOpenModalInput,
    handleCloseModalInput,
    openModal,
    setOpenModal,
    // Form Tim
    setFormTim,
    formInputTim,
    submitTambahTim,
    // Modal Hapus Tim
    openModalHapus,
    closeModalHapus,
    id,
    submitHapusTim,
}

return(
    <TimContext.Provider value={ctx}>
        {children}
    </TimContext.Provider>
)
}