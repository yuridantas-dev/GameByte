import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  baseBtn: {
    width: "100%",
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  baseText: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  primaryBtn: {
    backgroundColor: "#6b4ee8",
    shadowColor: "#6b4ee8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryText: {
    color: "#ffffff",
  },
  secondaryBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  secondaryText: {
    color: "#ffffff",
  },
  googleBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  googleText: {
    color: "#ffffff",
  },
  dangerBtn: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.35)",
  },
  dangerText: {
    color: "#f87171",
  },
  successBtn: {
    backgroundColor: "#22c55e",
  },
  successText: {
    color: "#ffffff",
  },
  disabledBtn: {
    opacity: 0.6,
  },
});
