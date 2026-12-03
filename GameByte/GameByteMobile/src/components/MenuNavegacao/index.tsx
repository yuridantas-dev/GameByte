import React, { useMemo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Home, LayoutGrid, Trophy, User, GraduationCap } from "lucide-react-native";
import { useApp, ScreenTab } from "../../hooks/useApp";
import { styles } from "./styles";

const ROUTE_TO_TAB: Record<string, ScreenTab> = {
  HomeScreen: "home",
  TrilhasScreen: "tracks",
  RankingScreen: "ranking",
  PerfilScreen: "profile",
  PainelProfessorScreen: "teacher",
};

const TAB_TO_ROUTE: Record<ScreenTab, string> = {
  home: "HomeScreen",
  tracks: "TrilhasScreen",
  ranking: "RankingScreen",
  profile: "PerfilScreen",
  teacher: "PainelProfessorScreen",
};

interface MenuNavegacaoProps {
  state?: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigation?: {
    navigate: (name: string) => void;
  };
}

export const MenuNavegacao = React.memo(function MenuNavegacao({
  state,
  navigation,
}: MenuNavegacaoProps) {
  const insets = useSafeAreaInsets();
  const { currentTab, setCurrentTab, userRole, classStudents, lives, setShowOutOfLivesModal } =
    useApp();

  const currentRouteName = state?.routes?.[state.index]?.name;
  const activeTab: ScreenTab = (currentRouteName && ROUTE_TO_TAB[currentRouteName]) || currentTab;

  const riskCount = useMemo(
    () => classStudents.filter((s) => s.lastActiveDaysAgo > 7).length,
    [classStudents]
  );

  const navItems: { tab: ScreenTab; label: string; icon: any; badge?: number }[] =
    userRole === "teacher"
      ? [
          { tab: "teacher", label: "Docente", icon: GraduationCap, badge: riskCount },
          { tab: "ranking", label: "Ranking", icon: Trophy },
          { tab: "profile", label: "Perfil", icon: User },
        ]
      : [
          { tab: "home", label: "Início", icon: Home },
          { tab: "tracks", label: "Trilhas", icon: LayoutGrid },
          { tab: "ranking", label: "Ranking", icon: Trophy },
          { tab: "profile", label: "Perfil", icon: User },
        ];

  const handlePressTab = (tab: ScreenTab) => {
    if (activeTab === tab) return;

    if (userRole === "student" && tab === "tracks" && lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }

    if (navigation) {
      navigation.navigate(TAB_TO_ROUTE[tab]);
    } else {
      setCurrentTab(tab);
    }
  };

  return (
    <View
      style={[
        styles.navContainer,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {navItems.map(({ tab, label, icon: Icon, badge }) => {
        const isActive = activeTab === tab;
        return (
          <TouchableOpacity
            key={tab}
            style={styles.navItem}
            onPress={() => handlePressTab(tab)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, isActive && styles.iconBoxActive]}>
              <Icon
                size={18}
                color={isActive ? "#ffffff" : "#9184aa"}
                strokeWidth={isActive ? 2.5 : 2}
              />
              {badge !== undefined && badge > 0 && (
                <View style={styles.riskBadgeDot}>
                  <Text style={styles.riskBadgeDotText}>{badge}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
});
