import axios from "axios"
import AsyncStorage from '@react-native-async-storage/async-storage';

const ApiClient = axios.create({
    baseURL: "http://192.168.102.31:8000/api",
    headers:{
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
})

ApiClient.interceptors.request.use(async config => {
    const token = await AsyncStorage.getItem("AuthToken")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

export default ApiClient