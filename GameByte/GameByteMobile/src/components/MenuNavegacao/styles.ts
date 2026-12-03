import { StyleSheet, Platform } from "react-native";

export const styles = StyleSheet.create({
  navContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(24, 13, 51, 0.98)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.08)",
    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 24 : 18,
    zIndex: 20,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 64,
  },
  iconBox: {
    width: 38,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 3,
  },
  iconBoxActive: {
    backgroundColor: "#5e40d3",
    shadowColor: "#5e40d3",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  navLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9184aa",
  },
  navLabelActive: {
    color: "#b9a7ff",
  },
  riskBadgeDot: {
    position: "absolute",
    top: -3,
    right: -3,
    backgroundColor: "#ef4444",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: "#180d33",
  },
  riskBadgeDotText: {
    fontSize: 8.5,
    fontWeight: "900",
    color: "#ffffff",
  },
});
