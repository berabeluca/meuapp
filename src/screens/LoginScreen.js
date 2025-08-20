import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import GoogleButton from "../components/GoogleButton";
import OtherButton from "../components/OtherButton";

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      {/* Imagem ilustrativa */}
      <Image
        source={require("../../assets/download.jpg")}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Texto */}
      <Text style={styles.title}>Ótimo dia!</Text>
      <Text style={styles.subtitle}>Como deseja acessar?</Text>

      {/* Botões */}
      <GoogleButton />
      <OtherButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 30,
  },
});
