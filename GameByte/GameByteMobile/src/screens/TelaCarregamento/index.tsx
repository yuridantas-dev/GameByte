import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  Animated,
  Easing,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";

const logoImage = require("../../../assets/logo_clean_transparent.png");

interface TelaCarregamentoProps {
  mensagem?: string;
  onFinish?: () => void;
  duration?: number;
}

export function TelaCarregamento({
  mensagem = "Carregando...",
  onFinish,
  duration = 2000,
}: TelaCarregamentoProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Fade in screen content
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    // 2. Infinite smooth rotation loop for the encircling ring
    const spinLoop = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    spinLoop.start();

    // 3. Completion timer if onFinish provided
    let timer: ReturnType<typeof setTimeout>;
    if (onFinish) {
      timer = setTimeout(() => {
        onFinish();
      }, duration);
    }

    return () => {
      spinLoop.stop();
      if (timer) clearTimeout(timer);
    };
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Animated.View style={[styles.contentBox, { opacity: fadeAnim }]}>
        {/* Logo with Encircling Spinning Loader Ring */}
        <View style={styles.loaderCircleContainer}>
          {/* Background Subtle Track */}
          <View style={styles.spinnerTrack} />

          {/* Active Spinning Ring */}
          <Animated.View
            style={[
              styles.spinningRing,
              {
                transform: [{ rotate: spin }],
              },
            ]}
          />

          {/* Logo Center */}
          <View style={styles.logoBox}>
            <Image
              source={logoImage}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Only "Carregando..." text below */}
        <Text style={styles.loadingText}>{mensagem}</Text>
      </Animated.View>
    </SafeAreaView>
  );
}
