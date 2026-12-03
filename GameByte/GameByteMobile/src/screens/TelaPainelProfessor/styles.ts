import { StyleSheet, Platform } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#160d2e",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
    maxWidth: 900,
    width: "100%",
    alignSelf: "center",
  },

  // Header Hero
  headerHero: {
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    marginBottom: 16,
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  badgeDocente: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(250, 204, 21, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(250, 204, 21, 0.35)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeDocenteText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#facc15",
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: -0.4,
    marginTop: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#c4b5fd",
    marginTop: 4,
    lineHeight: 16,
  },

  // KPIs
  kpiRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
  },
  kpiCardDanger: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "rgba(239, 68, 68, 0.35)",
  },
  kpiValue: {
    fontSize: 16,
    fontWeight: "900",
    color: "#ffffff",
    marginTop: 4,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  kpiValueDanger: {
    color: "#f87171",
  },
  kpiLabel: {
    fontSize: 8.5,
    fontWeight: "800",
    color: "#94a3b8",
    marginTop: 2,
    textAlign: "center",
  },

  // Seção de Turmas
  turmaSection: {
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.2,
  },
  sectionSubtitle: {
    fontSize: 11,
    color: "#94a3b8",
    marginBottom: 10,
  },
  turmaChipsContainer: {
    flexDirection: "row",
    gap: 10,
    paddingVertical: 2,
  },
  turmaCard: {
    minWidth: 120,
    backgroundColor: "#211440",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.08)",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  turmaCardSelected: {
    backgroundColor: "#311863",
    borderColor: "#a855f7",
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  turmaCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  turmaCardLabel: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#e2e8f0",
  },
  turmaCardLabelSelected: {
    color: "#ffffff",
  },
  turmaAlertDot: {
    backgroundColor: "#ef4444",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  turmaAlertDotText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#ffffff",
  },
  turmaCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.05)",
  },
  turmaCardCountText: {
    fontSize: 10.5,
    color: "#94a3b8",
    fontWeight: "700",
  },
  turmaCardCountTextSelected: {
    color: "#e9d5ff",
  },

  // Banner Informativo da Turma Ativa
  turmaBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(124, 58, 237, 0.12)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(124, 58, 237, 0.25)",
    padding: 12,
    marginBottom: 16,
    gap: 12,
  },
  turmaBannerIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "rgba(124, 58, 237, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  turmaBannerMeta: {
    flex: 1,
  },
  turmaBannerTitle: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#ffffff",
  },
  turmaBannerDesc: {
    fontSize: 11,
    color: "#c4b5fd",
    marginTop: 2,
  },

  // Busca e Filtros
  searchAndFiltersSection: {
    marginBottom: 14,
  },
  searchInputCustom: {
    marginBottom: 10,
  },
  filterPillsRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#211440",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  filterPillActive: {
    backgroundColor: "#5b21b6",
    borderColor: "#7c3aed",
  },
  filterPillDangerActive: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderColor: "#ef4444",
  },
  filterPillSuccessActive: {
    backgroundColor: "rgba(74, 222, 128, 0.2)",
    borderColor: "#4ade80",
  },
  filterPillText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#94a3b8",
  },
  filterPillTextActive: {
    color: "#ffffff",
  },
  filterPillDangerTextActive: {
    color: "#f87171",
  },
  filterPillSuccessTextActive: {
    color: "#4ade80",
  },

  // Lista de Alunos
  studentsListSection: {
    gap: 10,
  },
  studentCard: {
    backgroundColor: "#211440",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    padding: 14,
  },
  studentCardInfrequent: {
    borderColor: "rgba(239, 68, 68, 0.4)",
    backgroundColor: "rgba(33, 20, 64, 0.98)",
  },
  studentCardTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  studentAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#160d2e",
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.12)",
  },
  studentMainMeta: {
    flex: 1,
  },
  studentNameLine: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  studentName: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -0.2,
  },
  badgeDangerMini: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(239, 68, 68, 0.18)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeDangerMiniText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#f87171",
  },
  studentEmail: {
    fontSize: 11,
    color: "#94a3b8",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    marginTop: 2,
  },
  studentChipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  studentTurmaBadge: {
    backgroundColor: "rgba(168, 85, 247, 0.15)",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(168, 85, 247, 0.3)",
  },
  studentTurmaBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#d8b4fe",
  },
  frequencyStatusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  frequencyStatusBadgeSuccess: {
    backgroundColor: "rgba(74, 222, 128, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(74, 222, 128, 0.25)",
  },
  frequencyStatusBadgeDanger: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  frequencyStatusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  frequencyStatusBadgeTextSuccess: {
    color: "#4ade80",
  },
  frequencyStatusBadgeTextDanger: {
    color: "#f87171",
  },
  studentXpBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  studentXpBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#cbd5e1",
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  studentNotesBox: {
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
    borderLeftWidth: 3,
    borderLeftColor: "#7c3aed",
  },
  studentNotesText: {
    fontSize: 11,
    color: "#cbd5e1",
    lineHeight: 15,
    fontStyle: "italic",
  },

  // Empty State
  emptyStateBox: {
    backgroundColor: "#211440",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    padding: 30,
    alignItems: "center",
    marginTop: 10,
  },
  emptyStateTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#ffffff",
    marginTop: 12,
  },
  emptyStateDesc: {
    fontSize: 11.5,
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 16,
  },
});
