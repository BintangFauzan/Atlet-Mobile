import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ApiClient from "../api/ApiClient";
// import { useNavigation } from '@react-navigation/native';

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [authStatus, setAuthStatus] = useState("loading");
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  // const navigation = useNavigation()
  const [formLogin, setFormLogin] = useState({
    email: "",
    password: "",
  });

  const SubmitLogin = async () => {
    setLoading(true);
    try {
      const res = await ApiClient.post("/login", formLogin);
      const token = res.data.token;
      const dataUser = res.data.user;
      const UserId = res.data.user.id;
      const role = res.data.user.role;

      await AsyncStorage.setItem("AuthToken", token);
      await AsyncStorage.setItem("DataUser", JSON.stringify(dataUser));
      await AsyncStorage.setItem("UserId", toString(UserId));
      await AsyncStorage.setItem("UserRole", role);

      setUserRole(role);
      setAuthStatus("authenticated");
    } catch (err) {
      // Ambil pesan respon dari backend jika gagal
      if (err.response && err.response.data && err.response.data.message) {
        const validationErrors = err.response.data.validationErrors;
        if (validationErrors) {
          const firstError = Object.values(validationErrors)[0][0];
          setErrorMessage(firstError);
        } else {
          setErrorMessage(err.response.data.message);
        }
      } else {
        setErrorMessage("Terjadi kesalahan. Silahkan coba lagi");
        console.log("error", err);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem("AuthToken");
      const role = await AsyncStorage.getItem("UserRole");

      if (!token) {
        setAuthStatus("unauthenticated");
        return;
      }

      await ApiClient.get("/user/current", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserRole(role);
      setAuthStatus("authenticated");
    } catch (err) {
      await AsyncStorage.multiRemove([
        "AuthToken",
        "DataUser",
        "IdUser",
        "UserRole",
      ]);
      setAuthStatus("unauthenticated");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const submitLogout = async () => {
    const token = AsyncStorage.getItem("AuthToken");
    setLoading(true);
    try {
      await ApiClient.post(
        "/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      await AsyncStorage.getItem("AuthToken");
      await AsyncStorage.getItem("DataUser");
      await AsyncStorage.getItem("UserId");
      await AsyncStorage.getItem("UserRole");
      setUserRole(null);
      setAuthStatus("unauthenticated");
    } catch (err) {
      const errorMessage =
        err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : "Terjadi kesalahan saat login. Silakan coba lagi.";
      console.log(errorMessage);
      await AsyncStorage.getItem("AuthToken");
      await AsyncStorage.getItem("DataUser");
      await AsyncStorage.getItem("UserId");
      await AsyncStorage.getItem("UserRole");
      setUserRole(null);
      setAuthStatus("unauthenticated");
    } finally {
      setLoading(false);
    }
  };

  const ctx = {
    authStatus,
    userRole,
    setAuthStatus,
    loading,
    SubmitLogin,
    errorMessage,
    setFormLogin,
    formLogin,
    submitLogout,
  };

  return <AuthContext.Provider value={ctx}>{children}</AuthContext.Provider>;
}
