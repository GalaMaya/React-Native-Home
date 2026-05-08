import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Jhon Doe</Text>
      <Text style={styles.sub}>IT Developer</Text>

      <View style={styles.row}>
        <View style={styles.collumn}>
          <Text style={styles.label}>Posts</Text>
          <Text style={styles.post}>30</Text>
        </View>
        <View style={styles.collumn}>
          <Text style={styles.label}>Followers</Text>
          <Text style={styles.follower}>100</Text>
        </View>
        <View style={styles.collumn}>
          <Text style={styles.label}>Following</Text>
          <Text style={styles.following}>200</Text>
        </View>
      </View>

      <View style={styles.rowButton}>
        <TouchableOpacity
          style={styles.btnFollow}
          onPress={() => alert("Diklik!")}
        >
          <Text style={styles.btnText}>Follow</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnMessage}
          onPress={() => alert("Diklik!")}
        >
          <Text style={styles.btnText}>Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 50,
    flex: 1,
    backgroundColor: "#f0e8e8",
    alignItems: "center",
    justifyContent: "center",
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#310d0d",
  },

  sub: {
    fontSize: 15,
    color: "#280266",
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    marginBottom: 20,
  },

  rowButton: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
  },

  collumn: {
    alignItems: "center",
    justifyContent: "center",
    width: 100,
  },

  label: {
    fontSize: 15,
    color: "#280266",
    fontWeight: "bold",
  },

  post: {
    fontSize: 20,
  },

  follower: {
    fontSize: 20,
  },
  following: {
    fontSize: 20,
  },

  btnFollow: {
    flex: 1,
    backgroundColor: "#7c5cbf",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 10,
  },

  btnMessage: {
    flex: 1,
    backgroundColor: "#7c5cbf",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 10,
  },

  btnText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
