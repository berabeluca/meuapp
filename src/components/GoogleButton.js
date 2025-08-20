import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function GoogleButton() {
  return (
    <TouchableOpacity style={styles.button}>
      <Image
        source={require("../../assets/download.png")}
        style={styles.icon}
      />
      <Text style={styles.text}>Como deseja acessar?</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#34A853",
    padding: 12,
    borderRadius: 8,
    width: "100%",
    justifyContent: "center",
    marginBottom: 15,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
