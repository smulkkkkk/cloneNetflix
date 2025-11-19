import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export default StyleSheet.create({
  banner: {
    width: width,
    height: height * 0.70,  
    justifyContent: "flex-end",
    padding: 25,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)", 
  },

  title: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 18,
  },

  buttons: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 40,
  },

  playButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 5,
  },

  playText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 17,
  },

  infoButton: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 5,
  },

  infoText: {
    color: "white",
    fontSize: 16,
  },
});
