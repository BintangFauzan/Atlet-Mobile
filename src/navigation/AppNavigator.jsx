import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import ManagerScreen from "../screens/ManagerScreen";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { ActivityIndicator, View } from "react-native";
import AdminScreen from "../screens/Admin/AdminScreen";
import CoachScreen from "../screens/Coach/CoachScreen";
import PelatihScreenAdmin from "../screens/Admin/SubScreen/PelatihScreenAdmin";
import TimProvider from "../screens/Admin/context/TimContext";

const Stack = createNativeStackNavigator();
const AdminStack = createNativeStackNavigator();

function AdminNavigator() {
  return (
    <TimProvider>
      <AdminStack.Navigator>
        <AdminStack.Screen
          name="AdminHome"
          options={{ headerShown: false }}
          component={AdminScreen}
        />
        <AdminStack.Screen
          name="PelatihScreen"
          options={{ headerShown: false }}
          component={PelatihScreenAdmin}
        />
      </AdminStack.Navigator>
    </TimProvider>
  );
}

export default function AppNavigator({}) {
  const { authStatus, userRole } = useContext(AuthContext);

  // 1 Loading State
  if (authStatus === "loading") {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator>
          {authStatus === "unauthenticated" ? (
            //Jalur publik
            <Stack.Group>
              {userRole === null && (
                <Stack.Screen
                  name="Login"
                  options={{ headerShown: false }}
                  component={LoginScreen}
                />
              )}
            </Stack.Group>
          ) : (
            <Stack.Group>
              {userRole === "manager" && (
                <Stack.Screen
                  name="ManagerHome"
                  options={{ headerShown: false }}
                  component={ManagerScreen}
                />
              )}
              {userRole === "admin" && (
                <Stack.Screen
                  name="AdminApp"
                  options={{ headerShown: false }}
                  component={AdminNavigator}
                />
              )}
              {userRole === "coach" && (
                <Stack.Screen
                  name="CoachHome"
                  options={{ headerShown: false }}
                  component={CoachScreen}
                />
              )}
            </Stack.Group>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
