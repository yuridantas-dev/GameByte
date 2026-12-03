import React from "react";
import { StyleSheet, View, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { AppProvider } from "../src/context/AppContext";
import { useApp } from "../src/hooks/useApp";
import { TelaCarregamento } from "../src/screens/TelaCarregamento";
import { OutOfLivesModal } from "../src/components/OutOfLivesModal";

function RootLayoutContent() {
  const { isAppLoading, loadingMessage, setAppLoading } = useApp();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#160d2e" },
          animation: "fade",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="LoginScreen" />
        <Stack.Screen name="CadastroScreen" />
        <Stack.Screen name="(tabs)" />
      </Stack>

      <OutOfLivesModal />

      {isAppLoading && (
        <View style={styles.loadingOverlay}>
          <TelaCarregamento
            mensagem={loadingMessage}
            duration={2200}
            onFinish={() => setAppLoading(false)}
          />
        </View>
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutContent />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#160d2e",
    ...(Platform.OS === "web"
      ? { minHeight: "100vh" as any, width: "100%" }
      : {}),
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 9999,
    backgroundColor: "#160d2e",
  },
});
