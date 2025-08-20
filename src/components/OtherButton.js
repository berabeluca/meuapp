import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function OtherButton() {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.text}>Outras opções</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: "#bbb",
    padding: 12,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
});
