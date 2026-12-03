import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Flame, Zap, Trophy, Award, Compass } from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { ButtonCustom } from "../../components/ButtonCustom";
import { styles } from "./styles";

const { width: screenWidth } = Dimensions.get("window");
const isSmallDevice = screenWidth < 375;

const mascotCelebrate = require("../../../assets/mascote_transparent.png");

export function TelaInicio() {
  const { totalXp, levelInfo, setCurrentTab, setSelectedTrackId } = useApp();

  const handleStartTracks = () => {
    setSelectedTrackId(null);
    setCurrentTab("tracks");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Hero Card */}
      <LinearGradient
        colors={["#5e3ed2", "#3d277f", "#2c165d"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroCard}
      >
        <View style={styles.heroDecorativeRing} pointerEvents="none" />

        <View style={styles.heroTextContainer}>
          <Text style={styles.heroDate}>QUINTA · 21 DE AGOSTO</Text>
          <Text style={styles.heroTitle}>
            Bom te ver de volta,{"\n"}Marina
          </Text>
        </View>

        <View style={styles.heroMascotBox} pointerEvents="none">
          <Image
            source={mascotCelebrate}
            style={styles.heroMascot}
            resizeMode="contain"
          />
        </View>
      </LinearGradient>

      {/* Level Progress Banner */}
      <TouchableOpacity
        style={styles.levelBanner}
        activeOpacity={0.85}
        onPress={() => setCurrentTab("profile")}
      >
        <View style={[styles.levelAvatarThumb, { borderColor: levelInfo.currentAvatar.accentColor }]}>
          <Image
            source={levelInfo.currentAvatar.image}
            style={styles.levelAvatarThumbImg}
            resizeMode="cover"
          />
        </View>

        <View style={styles.levelBannerInfo}>
          <View style={styles.levelBannerHeader}>
            <View style={styles.levelBadgeMini}>
              <Text style={styles.levelBadgeMiniText}>NV. {levelInfo.level}</Text>
            </View>
            <Text style={styles.levelAvatarName} numberOfLines={1}>
              {levelInfo.currentAvatar.name}
            </Text>
            <Text style={styles.levelPercentText}>{levelInfo.progressPercent}%</Text>
          </View>

          {/* Progress Bar to next level */}
          <View style={styles.levelBarTrack}>
            <View
              style={[
                styles.levelBarFill,
                {
                  width: `${levelInfo.progressPercent}%`,
                  backgroundColor: levelInfo.currentAvatar.accentColor,
                },
              ]}
            />
          </View>

          <Text style={styles.levelSubtext}>
            {levelInfo.totalXp.toLocaleString("pt-BR")}/{levelInfo.levelMaxXp.toLocaleString("pt-BR")} XP · Faltam {levelInfo.levelMaxXp - levelInfo.totalXp} XP para Nv. {levelInfo.level + 1}
          </Text>
        </View>
      </TouchableOpacity>

      {/* 2. Three Stat Badges */}
      <View style={styles.statsRow}>
        {/* Streak */}
        <View style={styles.statCard}>
          <View style={[styles.statIconBox, styles.statIconStreak]}>
            <Flame size={16} color="#ff9b73" fill="#ff9b73" />
          </View>
          <Text style={styles.statLabel}>SEQUÊNCIA</Text>
          <Text style={styles.statValue} numberOfLines={1}>12 dias</Text>
        </View>

        {/* Total XP */}
        <View style={styles.statCard}>
          <View style={[styles.statIconBox, styles.statIconXp]}>
            <Zap size={16} color="#f6c768" fill="#f6c768" />
          </View>
          <Text style={styles.statLabel}>XP TOTAL</Text>
          <Text style={styles.statValue} numberOfLines={1}>{totalXp.toLocaleString("pt-BR")}</Text>
        </View>

        {/* Position */}
        <View style={styles.statCard}>
          <View style={[styles.statIconBox, styles.statIconRank]}>
            <Trophy size={16} color="#ae9aff" />
          </View>
          <Text style={styles.statLabel}>POSIÇÃO</Text>
          <Text style={styles.statValue} numberOfLines={1}>#18</Text>
        </View>
      </View>

      {/* 3. Section: Sua Jornada de Aprendizado */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Sua jornada de aprendizado</Text>
        <Text style={styles.sectionSubtitle}>Escolha um desafio e suba de nível</Text>
      </View>

      <View style={styles.journeyGrid}>
        {/* Main Challenge Card */}
        <LinearGradient
          colors={["#4d2daa", "#2a1367", "#120531"]}
          style={styles.challengeCard}
        >
          <View style={styles.challengeBadge}>
            <Text style={styles.challengeBadgeText}>MAPA DE CARREIRA</Text>
          </View>
          <Text style={styles.challengeTitle}>
            Pronto para escolher sua trilha profissionalizante?
          </Text>
          <Text style={styles.challengeDesc}>
            Conclua as matérias fundamentais para desbloquear especializações em Cibersegurança, Full Stack, Cloud e Inteligência Artificial no GameByte.
          </Text>

          <ButtonCustom
            title="Explorar Trilhas"
            onPress={handleStartTracks}
            icon={<Compass size={15} color="#ffffff" />}
            style={styles.challengeButtonCustom}
          />
        </LinearGradient>

        {/* Next Achievement Card */}
        <View style={styles.achievementCard}>
          <View style={styles.achievementHeader}>
            <View style={styles.achievementIconBox}>
              <Award size={18} color="#472c11" />
            </View>
            <View>
              <Text style={styles.achievementTopText}>Quase lá!</Text>
              <Text style={styles.achievementSubText}>Próxima conquista</Text>
            </View>
          </View>

          <Text style={styles.achievementName}>Exploradora de dados</Text>
          <Text style={styles.achievementProgressCount}>3/5 conquistas</Text>

          <View style={styles.achievementBarTrack}>
            <View style={[styles.achievementBarFill, styles.achievementBarFill60]} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
