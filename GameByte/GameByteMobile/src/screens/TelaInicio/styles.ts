import { StyleSheet, Platform, Dimensions } from "react-native";

const { width: screenWidth } = Dimensions.get("window");
const isSmallDevice = screenWidth < 375;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#160d2e",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 110,
    maxWidth: 600,
    width: "100%",
    alignSelf: "center",
  },

  // Hero Card
  heroCard: {
    position: "relative",
    borderRadius: 24,
    padding: 18,
    minHeight: isSmallDevice ? 135 : 150,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(133, 108, 233, 0.25)",
  },
  heroDecorativeRing: {
    position: "absolute",
    top: -40,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 16,
    borderColor: "rgba(157, 135, 243, 0.2)",
  },
  heroTextContainer: {
    maxWidth: isSmallDevice ? "58%" : "62%",
    zIndex: 2,
  },
  heroDate: {
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 9,
    fontWeight: "700",
    color: "#d5caff",
    letterSpacing: 1.4,
  },
  heroTitle: {
    fontSize: isSmallDevice ? 18 : 20,
    lineHeight: isSmallDevice ? 22 : 24,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.5,
    marginTop: 6,
  },
  heroSparkle: {
    color: "#f6c768",
  },
  heroMascotBox: {
    position: "absolute",
    right: -20,
    bottom: -15,
    width: isSmallDevice ? 145 : 165,
    height: isSmallDevice ? 145 : 165,
    zIndex: 1,
  },
  heroMascot: {
    width: "100%",
    height: "100%",
  },

  // Level Progress Banner
  levelBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(33, 20, 64, 0.8)",
    borderWidth: 1,
    borderColor: "rgba(141, 117, 243, 0.25)",
    borderRadius: 18,
    padding: 10,
    marginTop: 12,
    gap: 10,
  },
  levelAvatarThumb: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: "#160d2e",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  levelAvatarThumbImg: {
    width: "100%",
    height: "100%",
  },
  levelBannerInfo: {
    flex: 1,
  },
  levelBannerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  levelBadgeMini: {
    backgroundColor: "#6b4ee8",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  levelBadgeMiniText: {
    fontSize: 8.5,
    fontWeight: "900",
    color: "#ffffff",
  },
  levelAvatarName: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: "800",
    color: "#ffffff",
  },
  levelPercentText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#f8c662",
  },
  levelBarTrack: {
    width: "100%",
    height: 5,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  levelBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  levelSubtext: {
    fontSize: 9,
    color: "#a69bbf",
    marginTop: 3,
    fontWeight: "600",
  },

  // 3 Stats
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.045)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.07)",
    borderRadius: 18,
    padding: 10,
  },
  statIconBox: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 8,
    fontWeight: "800",
    color: "#a69bbf",
    letterSpacing: 1,
  },
  statValue: {
    fontSize: isSmallDevice ? 13.5 : 15,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.3,
    marginTop: 2,
  },

  // Section Headers
  sectionHeader: {
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    fontSize: 11,
    color: "#9e94b5",
    marginTop: 1,
  },

  // Journey Grid
  journeyGrid: {
    gap: 12,
  },
  challengeCard: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    padding: 18,
  },
  challengeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 191, 102, 0.15)",
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 8,
  },
  challengeBadgeText: {
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 8.5,
    fontWeight: "800",
    color: "#ffc67a",
    letterSpacing: 1,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: 20,
    letterSpacing: -0.3,
  },
  challengeDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    color: "#aaa0c0",
    marginTop: 4,
    marginBottom: 14,
  },
  challengeButtonCustom: {
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  // Achievement Card
  achievementCard: {
    backgroundColor: "#211440",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 22,
    padding: 16,
  },
  achievementHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  achievementIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#f2bb5e",
    alignItems: "center",
    justifyContent: "center",
  },
  achievementTopText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#ffffff",
  },
  achievementSubText: {
    fontSize: 9.5,
    color: "#a79abb",
  },
  achievementName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#ffffff",
    marginTop: 10,
  },
  achievementProgressCount: {
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 9.5,
    color: "#f5c463",
    marginTop: 2,
    marginBottom: 6,
  },
  achievementBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255, 255, 255, 0.09)",
    overflow: "hidden",
  },
  achievementBarFill: {
    height: "100%",
    borderRadius: 3,
    backgroundColor: "#f3bd5d",
  },
  achievementBarFill60: {
    width: "60%",
  },
  statIconStreak: {
    backgroundColor: "#55304c",
  },
  statIconXp: {
    backgroundColor: "#55472a",
  },
  statIconRank: {
    backgroundColor: "#443475",
  },
});
