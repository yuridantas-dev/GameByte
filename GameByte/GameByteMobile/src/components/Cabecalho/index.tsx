import React from "react";
import { View, Text, Image, TouchableOpacity, Platform } from "react-native";
import { Zap, GraduationCap } from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { HeartDisplay } from "../HeartDisplay";
import { styles } from "./styles";

const appIconImage = require("../../../assets/logo_clean_transparent.png");

export function Cabecalho() {
  const { levelInfo, lives, setShowOutOfLivesModal, setCurrentTab, userRole } = useApp();

  return (
    <View style={styles.headerContainer}>
      {/* Left: Logo (Apenas a logo do app GameByte) */}
      <TouchableOpacity 
        style={styles.logoRow} 
        activeOpacity={0.8}
        onPress={() => setCurrentTab(userRole === "teacher" ? "teacher" : "home")}
      >
        <View style={styles.logoIconBox}>
          <Image source={appIconImage} style={styles.logoIcon} resizeMode="cover" />
        </View>
      </TouchableOpacity>

      {/* Right: Actions depend on User Role */}
      {userRole === "teacher" ? (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.teacherHeaderBadge}
            onPress={() => setCurrentTab("profile")}
            activeOpacity={0.8}
          >
            <GraduationCap size={14} color="#facc15" />
            <Text style={styles.teacherHeaderBadgeText}>Prof. Rodrigo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.actionsRow}>
          {/* Lives Hearts Pill */}
          <TouchableOpacity
            style={[styles.livesPill, lives <= 0 && styles.livesPillDead]}
            activeOpacity={0.8}
            onPress={() => {
              if (lives <= 0) setShowOutOfLivesModal(true);
              else setCurrentTab("profile");
            }}
          >
            <HeartDisplay lives={lives} size={13} />
          </TouchableOpacity>

          {/* XP Pill with Level & Progress Bar */}
          <TouchableOpacity
            style={styles.xpPill}
            activeOpacity={0.8}
            onPress={() => setCurrentTab("profile")}
          >
            <View style={styles.xpTopRow}>
              <View style={styles.levelTag}>
                <Text style={styles.levelTagText}>Nv. {levelInfo.level}</Text>
              </View>
              <View style={styles.xpValueRow}>
                <Zap size={10} color="#f8c662" fill="#f8c662" />
                <Text style={styles.xpText}>
                  {levelInfo.totalXp.toLocaleString("pt-BR")}/{levelInfo.levelMaxXp.toLocaleString("pt-BR")}
                </Text>
              </View>
            </View>

            {/* Micro Progress Bar */}
            <View style={styles.xpBarTrack}>
              <View style={[styles.xpBarFill, { width: `${levelInfo.progressPercent}%` }]} />
            </View>
          </TouchableOpacity>

          {/* 3D Avatar */}
          <TouchableOpacity
            style={[styles.avatarButton, { borderColor: levelInfo.currentAvatar.accentColor }]}
            onPress={() => setCurrentTab("profile")}
            activeOpacity={0.8}
          >
            <Image
              source={levelInfo.currentAvatar.image}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
