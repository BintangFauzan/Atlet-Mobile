import AppNavigator from "./src/navigation/AppNavigator";
import AuthProvider from "./src/navigation/AuthContext";
import { PaperProvider } from "react-native-paper";

export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </PaperProvider>
  );
}
