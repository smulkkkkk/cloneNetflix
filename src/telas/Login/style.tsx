import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  container: {
    width: "100%",
    alignItems: "center",
  },

  // LOGO MAIOR
  logo: {
    width: 180,       // antes estava muito pequeno
    height: 100,
    resizeMode: "contain",
    marginBottom: 40,
  },

  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 6,
    marginBottom: 12,
    color: "white",
  },

  primaryButton: {
    width: "100%",
    backgroundColor: "#E50914",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 12,
  },

  primaryButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  orText: {
    marginVertical: 12,
    color: "#aaa",
  },

  secondaryButton: {
    width: "100%",
    backgroundColor: "#444",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "white",
  },

  forgot: {
    marginTop: 15,
    color: "#aaa",
    fontSize: 13,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 12,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderColor: "#aaa",
    marginRight: 10,
  },

  remember: {
    color: "#aaa",
  },

  footer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: "#333",
    paddingTop: 20,
    width: "100%",
  },

  footerText: {
    color: "#aaa",
    textAlign: "center",
  },

  link: {
    color: "white",
    fontWeight: "bold",
  },
});
