import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  heartsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  livesText: {
    fontSize: 10.5,
    fontWeight: "800",
    color: "#fca5a5",
    fontFamily: "monospace",
  },
  heartRelativeBox: {
    position: "relative",
  },
  halfHeartClip: {
    position: "absolute",
    top: 0,
    left: 0,
    overflow: "hidden",
  },
});
