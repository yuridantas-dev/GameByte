import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from "react-native";
import { styles } from "./styles";

interface ButtonCustomProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "google" | "danger" | "success";
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function ButtonCustom({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}: ButtonCustomProps) {
  const getVariantStyle = () => {
    switch (variant) {
      case "secondary":
        return styles.secondaryBtn;
      case "google":
        return styles.googleBtn;
      case "danger":
        return styles.dangerBtn;
      case "success":
        return styles.successBtn;
      default:
        return styles.primaryBtn;
    }
  };

  const getVariantTextStyle = () => {
    switch (variant) {
      case "secondary":
        return styles.secondaryText;
      case "google":
        return styles.googleText;
      case "danger":
        return styles.dangerText;
      case "success":
        return styles.successText;
      default:
        return styles.primaryText;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.baseBtn,
        getVariantStyle(),
        (disabled || loading) && styles.disabledBtn,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variant === "secondary" ? "#7c3aed" : "#ffffff"} size="small" />
      ) : (
        <View style={styles.contentRow}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={[styles.baseText, getVariantTextStyle(), textStyle]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
