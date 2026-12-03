import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 12,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#c7bede",
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
  },
  inputContainerFocused: {
    borderColor: "#8b6ff9",
    backgroundColor: "rgba(139, 111, 249, 0.08)",
  },
  inputContainerError: {
    borderColor: "#ef4444",
    backgroundColor: "rgba(239, 68, 68, 0.08)",
  },
  leftIconBox: {
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rightIconBtn: {
    padding: 6,
    marginLeft: 4,
  },
  textInput: {
    flex: 1,
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "500",
    height: "100%",
  },
  errorText: {
    fontSize: 10.5,
    fontWeight: "600",
    color: "#f87171",
    marginTop: 4,
    marginLeft: 2,
  },
});
