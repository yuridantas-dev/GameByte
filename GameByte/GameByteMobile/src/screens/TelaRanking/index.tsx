import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Crown, Flame, Users, ChevronRight, X, Sparkles, ShieldCheck, GraduationCap, Award } from "lucide-react-native";
import { leaderboardData, avatars3DData } from "../../data/mockData";
import { Avatar3D } from "../../types";
import { useApp } from "../../hooks/useApp";
import { ButtonCustom } from "../../components/ButtonCustom";
import { styles } from "./styles";

const { width: screenWidth } = Dimensions.get("window");
const isSmallDevice = screenWidth < 375;

export function TelaRanking() {
  const { totalXp, levelInfo, userRole, classStudents } = useApp();
  const [period, setPeriod] = useState("Esta semana");
  const [inspectAvatar, setInspectAvatar] = useState<Avatar3D | null>(null);

  const getAvatarForUser = (avatarId?: number) => {
    return avatars3DData.find((a) => a.id === avatarId) || avatars3DData[0];
  };

  const podiumUsers = [
    {
      ...leaderboardData[1],
      avatar: getAvatarForUser(leaderboardData[1].avatarId),
      rank: 2,
      height: 95,
      colors: ["rgba(37, 27, 79, 0.8)", "rgba(30, 20, 66, 0.95)"] as [string, string],
      badgeBg: "rgba(203, 213, 225, 0.2)",
      badgeText: "#cbd5e1",
      ringColor: "rgba(148, 163, 184, 0.6)",
    },
    {
      ...leaderboardData[0],
      avatar: getAvatarForUser(leaderboardData[0].avatarId),
      rank: 1,
      height: 125,
      colors: ["rgba(67, 45, 29, 0.9)", "rgba(39, 26, 16, 0.98)"] as [string, string],
      badgeBg: "rgba(255, 215, 0, 0.3)",
      badgeText: "#ffd700",
      ringColor: "#facc15",
    },
    {
      ...leaderboardData[2],
      avatar: getAvatarForUser(leaderboardData[2].avatarId),
      rank: 3,
      height: 75,
      colors: ["rgba(37, 27, 79, 0.8)", "rgba(30, 20, 66, 0.95)"] as [string, string],
      badgeBg: "rgba(205, 127, 50, 0.25)",
      badgeText: "#fca5a5",
      ringColor: "rgba(205, 127, 50, 0.6)",
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerBlock}>
        <View style={styles.headerRow}>
          <View style={styles.headerTitleBox}>
            <Text style={styles.headerTagline}>CLASSIFICAÇÃO GAMIFICADA</Text>
            <Text style={styles.headerTitle}>Ranking da galera.</Text>
            <Text style={styles.headerSubtitle}>
              Toque em qualquer Avatar 3D para inspecionar seus detalhes e nível!
            </Text>
          </View>

          <TouchableOpacity
            style={styles.periodButton}
            onPress={() =>
              setPeriod(period === "Esta semana" ? "Este mês" : "Esta semana")
            }
            activeOpacity={0.7}
          >
            <Text style={styles.periodButtonText}>{period}</Text>
            <ChevronRight size={12} color="#d7d1e5" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Podium Display */}
      <View style={styles.podiumContainer}>
        <View style={styles.podiumGlow} pointerEvents="none" />

        <View style={styles.podiumRow}>
          {podiumUsers.map((user) => (
            <View key={user.name} style={styles.podiumColumn}>
              {/* Crown or Medal */}
              <View style={styles.podiumEmojiBox}>
                {user.rank === 1 ? (
                  <Crown size={22} color="#f5c463" fill="#f5c463" />
                ) : user.rank === 2 ? (
                  <Award size={20} color="#cbd5e1" />
                ) : (
                  <Award size={20} color="#fca5a5" />
                )}
              </View>

              {/* 3D Avatar Image */}
              <TouchableOpacity
                style={[
                  styles.podiumAvatar,
                  user.rank === 1 && styles.podiumAvatarFirst,
                  { borderColor: user.avatar.accentColor },
                ]}
                activeOpacity={0.8}
                onPress={() => setInspectAvatar(user.avatar)}
              >
                <Image
                  source={user.avatar.image}
                  style={styles.podiumAvatarImg}
                  resizeMode="cover"
                />
                <View
                  style={[
                    styles.podiumRankBadge,
                    { backgroundColor: user.badgeBg },
                  ]}
                >
                  <Text
                    style={[styles.podiumRankText, { color: user.badgeText }]}
                  >
                    {user.rank}
                  </Text>
                </View>
              </TouchableOpacity>

              {/* User Name & XP */}
              <Text style={styles.podiumUserName} numberOfLines={1}>
                {user.name.split(" ")[0]}
              </Text>
              <Text
                style={[
                  styles.podiumUserXp,
                  user.rank === 1 && styles.podiumUserXpGold,
                ]}
              >
                {user.xp} XP
              </Text>

              {/* Pedestal Block */}
              <LinearGradient
                colors={user.colors}
                style={[styles.podiumPedestal, { height: user.height }]}
              >
                <Text style={styles.podiumPedestalRank}>#{user.rank}</Text>
                <View style={styles.podiumStreakBadge}>
                  <Flame size={10} color="#ff965e" fill="#ff965e" />
                  <Text style={styles.podiumStreakText}>{user.streak}d</Text>
                </View>
              </LinearGradient>
            </View>
          ))}
        </View>
      </View>

      {/* Full Leaderboard Table */}
      <View style={styles.tableCard}>
        <View style={styles.tableHeader}>
          <Text style={styles.tableTitle}>Tabela completa</Text>
          <Users size={15} color="#a795da" />
        </View>

        {leaderboardData.map((user, index) => {
          const uAvatar = getAvatarForUser(user.avatarId);
          return (
            <View
              key={user.name}
              style={[
                styles.tableRow,
                index < leaderboardData.length - 1 && styles.tableRowBorder,
              ]}
            >
              <Text style={styles.tableRankNum}>
                {index < 9 ? `0${index + 1}` : index + 1}
              </Text>

              {/* 3D Avatar Image with inspect modal */}
              <TouchableOpacity
                style={[styles.tableAvatar, { borderColor: uAvatar.accentColor }]}
                activeOpacity={0.8}
                onPress={() => setInspectAvatar(uAvatar)}
              >
                <Image
                  source={uAvatar.image}
                  style={styles.tableAvatarImg}
                  resizeMode="cover"
                />
              </TouchableOpacity>

              <View style={styles.tableUserInfo}>
                <View style={styles.userNameRow}>
                  <Text style={styles.tableUserName} numberOfLines={1}>
                    {user.name}
                  </Text>
                  <View style={[styles.userLevelTag, { backgroundColor: uAvatar.accentColor + "25" }]}>
                    <Text style={[styles.userLevelTagText, { color: uAvatar.accentColor }]}>
                      Nv. {user.level || 1}
                    </Text>
                  </View>
                </View>
                <View style={styles.tableUserStreakRow}>
                  <Flame size={10} color="#ff965e" fill="#ff965e" />
                  <Text style={styles.tableUserStreakText}>
                    {user.streak}d seguidos · {uAvatar.name}
                  </Text>
                </View>
              </View>

              <Text style={styles.tableUserXp}>{user.xp} XP</Text>
            </View>
          );
        })}

        {/* Current User Row (Aluno) ou Banner de Monitoramento (Docente) */}
        {userRole === "teacher" ? (
          <View style={styles.teacherRankBanner}>
            <View style={styles.teacherRankIconBox}>
              <GraduationCap size={16} color="#facc15" />
            </View>
            <View style={styles.teacherRankInfo}>
              <Text style={styles.teacherRankTitle}>Acompanhamento Docente · Turma CCI</Text>
              <Text style={styles.teacherRankSubtitle}>
                Ranking em tempo real dos {classStudents.length} alunos matriculados em ADS.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.currentUserRow}>
            <Text style={styles.currentUserRank}>18</Text>
            <TouchableOpacity
              style={[styles.currentUserAvatar, { borderColor: levelInfo.currentAvatar.accentColor }]}
              activeOpacity={0.8}
              onPress={() => setInspectAvatar(levelInfo.currentAvatar)}
            >
              <Image
                source={levelInfo.currentAvatar.image}
                style={styles.tableAvatarImg}
                resizeMode="cover"
              />
            </TouchableOpacity>
            <View style={styles.currentUserInfo}>
              <View style={styles.userNameRow}>
                <Text style={styles.currentUserName}>Você · Marina</Text>
                <View style={[styles.userLevelTag, { backgroundColor: levelInfo.currentAvatar.accentColor + "25" }]}>
                  <Text style={[styles.userLevelTagText, { color: levelInfo.currentAvatar.accentColor }]}>
                    Nv. {levelInfo.level}
                  </Text>
                </View>
              </View>
              <Text style={styles.currentUserSubText} numberOfLines={1}>
                {levelInfo.currentAvatar.name} · {levelInfo.totalXp.toLocaleString("pt-BR")}/{levelInfo.levelMaxXp.toLocaleString("pt-BR")} XP
              </Text>
            </View>
            <Text style={styles.currentUserXp}>
              {totalXp.toLocaleString("pt-BR")} XP
            </Text>
          </View>
        )}
      </View>

      {/* 3D Avatar Inspection Modal */}
      <Modal
        visible={inspectAvatar !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setInspectAvatar(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setInspectAvatar(null)}
            >
              <X size={18} color="#ffffff" />
            </TouchableOpacity>

            {inspectAvatar && (
              <View style={styles.modalBodyCentered}>
                {/* 3D Avatar Image Big Render */}
                <View
                  style={[
                    styles.modalAvatarBox,
                    { borderColor: inspectAvatar.accentColor },
                  ]}
                >
                  <Image
                    source={inspectAvatar.image}
                    style={styles.modalAvatarImage}
                    resizeMode="cover"
                  />
                  <View
                    style={[
                      styles.modalLevelTag,
                      { backgroundColor: inspectAvatar.accentColor },
                    ]}
                  >
                    <Text style={styles.modalLevelTagText}>
                      NÍVEL {inspectAvatar.levelRequired}
                    </Text>
                  </View>
                </View>

                <Text style={styles.modalAvatarName}>{inspectAvatar.name}</Text>
                <Text style={styles.modalAvatarTitle}>{inspectAvatar.title}</Text>
                <Text style={styles.modalAvatarDesc}>{inspectAvatar.description}</Text>

                {/* Lore Card */}
                <View style={styles.modalLoreBox}>
                  <View style={styles.modalLoreHeader}>
                    <Sparkles size={14} color="#facc15" />
                    <Text style={styles.modalLoreTitle}>História & Habilidade</Text>
                  </View>
                  <Text style={styles.modalLoreText}>{inspectAvatar.lore}</Text>
                  <View style={styles.modalPerkBadge}>
                    <ShieldCheck size={14} color="#4ade80" />
                    <Text style={styles.modalPerkText}>{inspectAvatar.perk}</Text>
                  </View>
                </View>

                <ButtonCustom
                  title="Fechar Detalhes"
                  variant="secondary"
                  onPress={() => setInspectAvatar(null)}
                  style={styles.modalDismissCustom}
                />
              </View>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
