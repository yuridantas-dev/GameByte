import { StyleSheet, Platform, StatusBar } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#160d2e",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0,
  },
  contentBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  loaderCircleContainer: {
    width: 140,
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 24,
  },
  spinnerTrack: {
    position: "absolute",
    width: 136,
    height: 136,
    borderRadius: 68,
    borderWidth: 3,
    borderColor: "rgba(168, 85, 247, 0.15)",
  },
  spinningRing: {
    position: "absolute",
    width: 136,
    height: 136,
    borderRadius: 68,
    borderWidth: 3,
    borderColor: "transparent",
    borderTopColor: "#b78af7",
    borderRightColor: "#8b5cf6",
  },
  logoBox: {
    width: 90,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: "100%",
    height: "100%",
  },
  loadingText: {
    fontSize: 14,
    color: "#bba8db",
    fontWeight: "600",
    letterSpacing: 0.8,
  },
});
