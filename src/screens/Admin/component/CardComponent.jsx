import { Button, Card, Text } from "react-native-paper";
import { StyleSheet, View, ScrollView } from "react-native";
import { useContext, useEffect, useState } from "react";
import { TimContext } from "../context/TimContext";
import profile from "../../../../assets/profile.png";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CardComponent({
  title,
  subtitle,
  items,
  onEdit,
  onDelete,
  image,
}) {
  const [role, setRole] = useState(null)
  const token = async () => {
    const getToken = await AsyncStorage.getItem("AuthToken");
    console.log("Token", getToken);
  };
  useEffect(() => {
    token();
  }, []);
  const roleUser = async () => {
    const role = await AsyncStorage.getItem("UserRole");
    setRole(role)
  };
  useEffect(() => {
    roleUser()
  }, [])
  return (
    <>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge">{title}</Text>
          <Text variant="bodyMedium">{subtitle}</Text>
        </Card.Content>

        <View style={styles.row}>
          <Card.Cover style={styles.imageProfile} source={image || profile} />
          <View style={styles.listContainer}>
            {role === "admin" && (
              <>
                <Text style={styles.listTitle}>Daftar: </Text>
                {items &&
                  items.map((item, index) => (
                    <Text key={item.id || index}>
                      {index + 1}. {item.name || item.nama}
                    </Text>
                  ))}
              </>
            )}
          </View>
        </View>

        <Card.Actions>
          <Button onPress={onEdit}>Edit</Button>
          <Button textColor="red" onPress={onDelete}>
            Delete
          </Button>
        </Card.Actions>
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 15, marginHorizontal: 10 },
  row: { flexDirection: "row", padding: 10 },
  imageProfile: { width: 120, height: 120, borderRadius: 10 },
  listContainer: { marginLeft: 15, flex: 1 },
  listTitle: { fontSize: 15, fontWeight: "bold" },
});
