import React from "react";
import { StyleSheet, View, StatusBar as RNStatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, Tabs } from "expo-router";
import { useApp } from "../../src/hooks/useApp";
import { Cabecalho } from "../../src/components/Cabecalho";
import { MenuNavegacao } from "../../src/components/MenuNavegacao";

const renderCustomTabBar = (props: any) => (
  <MenuNavegacao state={props.state} navigation={props.navigation} />
);

export default function TabsLayout() {
  const { isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return <Redirect href={"/LoginScreen" as any} />;
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <RNStatusBar barStyle="light-content" />
      <Cabecalho />
      <View style={styles.screenContainer}>
        <Tabs
          detachInactiveScreens={false}
          screenOptions={{
            headerShown: false,
            animation: "none",
            lazy: false,
            freezeOnBlur: true,
            sceneStyle: { backgroundColor: "#160d2e" },
          }}
          tabBar={renderCustomTabBar}
        >
          <Tabs.Screen name="HomeScreen" />
          <Tabs.Screen name="TrilhasScreen" />
          <Tabs.Screen name="RankingScreen" />
          <Tabs.Screen name="PerfilScreen" />
          <Tabs.Screen name="PainelProfessorScreen" />
        </Tabs>
      </View>
    </SafeAreaView>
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
