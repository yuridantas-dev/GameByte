import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Home, LayoutGrid, Trophy, User, GraduationCap } from "lucide-react-native";
import { useApp, ScreenTab, PATHNAME_TO_TAB } from "../../hooks/useApp";
import { styles } from "./styles";

export function MenuNavegacao() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { currentTab, setCurrentTab, userRole, classStudents } = useApp();

  const activeTab = PATHNAME_TO_TAB[pathname] ?? currentTab;
  const riskCount = classStudents.filter((s) => s.lastActiveDaysAgo > 7).length;

  const navItems: { tab: ScreenTab; label: string; icon: any; badge?: number }[] =
    userRole === "teacher"
      ? [
          { tab: "teacher" as ScreenTab, label: "Docente", icon: GraduationCap, badge: riskCount },
          { tab: "ranking" as ScreenTab, label: "Ranking", icon: Trophy },
          { tab: "profile" as ScreenTab, label: "Perfil", icon: User },
        ]
      : [
          { tab: "home" as ScreenTab, label: "Início", icon: Home },
          { tab: "tracks" as ScreenTab, label: "Trilhas", icon: LayoutGrid },
          { tab: "ranking" as ScreenTab, label: "Ranking", icon: Trophy },
          { tab: "profile" as ScreenTab, label: "Perfil", icon: User },
        ];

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
            onPress={() => setCurrentTab(tab)}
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
}
