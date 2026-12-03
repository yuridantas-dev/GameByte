import React from "react";
import { StyleSheet, View, StatusBar as RNStatusBar } from "react-native";
import { Redirect, Tabs } from "expo-router";
import { useApp } from "../../src/hooks/useApp";
import { Cabecalho } from "../../src/components/Cabecalho";
import { MenuNavegacao } from "../../src/components/MenuNavegacao";

export default function TabsLayout() {
  const { isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return <Redirect href={"/LoginScreen" as any} />;
  }

  return (
    <View style={styles.safeArea}>
      <RNStatusBar barStyle="light-content" backgroundColor="#160d2e" translucent={false} />
      <Cabecalho />
      <View style={styles.screenContainer}>
        <Tabs
          screenOptions={{
            headerShown: false,
            sceneStyle: { backgroundColor: "#160d2e" },
          }}
          tabBar={() => <MenuNavegacao />}
        >
          <Tabs.Screen name="HomeScreen" />
          <Tabs.Screen name="TrilhasScreen" />
          <Tabs.Screen name="RankingScreen" />
          <Tabs.Screen name="PerfilScreen" />
          <Tabs.Screen name="PainelProfessorScreen" />
        </Tabs>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#160d2e",
  },
  screenContainer: {
    flex: 1,
    backgroundColor: "#160d2e",
  },
});
