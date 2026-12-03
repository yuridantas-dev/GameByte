import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, Lock, Mail, User } from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { ButtonCustom } from "../../components/ButtonCustom";
import { InputCustom } from "../../components/InputCustom";
import { styles } from "./styles";

const appIconImage = require("../../../assets/logo_clean_transparent.png");
const TURMAS_OPTIONS = ["ADS 1", "ADS 2", "ADS 3", "ADS 4", "ADS 5"] as const;

export function TelaCadastro() {
  const { login } = useApp();
  const insets = useSafeAreaInsets();

  const [selectedRole, setSelectedRole] = useState<"student" | "teacher">("student");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTurma, setSelectedTurma] = useState<(typeof TURMAS_OPTIONS)[number]>("ADS 1");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelectRole = (role: "student" | "teacher") => {
    setSelectedRole(role);
    setErrorMessage(null);
  };

  const handleRegister = () => {
    if (!nome.trim() || nome.trim().length < 3) {
      setErrorMessage("Digite seu nome completo (mínimo 3 caracteres).");
      return;
    }

    const expectedDomain =
      selectedRole === "teacher" ? "@portalcci.com.br" : "@faculdadecci.com.br";

    if (!email.trim() || !email.includes("@") || !email.includes(".")) {
      setErrorMessage(`Informe um e-mail institucional válido (${expectedDomain}).`);
      return;
    }

    if (!email.toLowerCase().endsWith(expectedDomain)) {
      setErrorMessage(
        selectedRole === "teacher"
          ? "Para professor, utilize o domínio @portalcci.com.br."
          : "Para aluno, utilize o domínio @faculdadecci.com.br."
      );
      return;
    }

    if (senha.length < 6) {
      setErrorMessage("A senha deve conter no mínimo 6 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErrorMessage("As senhas não conferem. Verifique e tente novamente.");
      return;
    }

    setErrorMessage(null);
    setLoading(true);
    login(selectedRole);
    setLoading(false);
  };

  return (
    <View style={styles.rootContainer}>
      <StatusBar barStyle="light-content" />

      <View style={styles.glowTop} pointerEvents="none" />
      <View style={styles.glowBottom} pointerEvents="none" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.cardContainer}>
          <LinearGradient
            colors={["#754fdf", "#5535b7", "#2c165d"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.heroSection, { paddingTop: Math.max(insets.top, 16) + 12 }]}
          >
            <View style={styles.decorativeRingTop} pointerEvents="none" />

            <View style={styles.topHeaderRow}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
                activeOpacity={0.75}
              >
                <ArrowLeft size={18} color="#ffffff" />
              </TouchableOpacity>

              <View style={styles.logoRow}>
                <View style={styles.logoIconBox}>
                  <Image
                    source={appIconImage}
                    style={styles.logoIcon}
                    resizeMode="cover"
                  />
                </View>
                <Text style={styles.logoText}>GameByte</Text>
              </View>
            </View>

            <View style={styles.heroCopy}>
              <Text style={styles.tagline}>NOVO CADASTRO</Text>
              <Text style={styles.heroTitle}>Crie sua conta institucional.</Text>
            </View>
          </LinearGradient>

          <View style={[styles.formSection, { paddingBottom: Math.max(insets.bottom, 24) }]}>
            <View style={styles.roleSegmentContainer}>
              <TouchableOpacity
                style={[
                  styles.roleSegmentBtn,
                  selectedRole === "student" && styles.roleSegmentBtnActive,
                ]}
                onPress={() => handleSelectRole("student")}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.roleSegmentText,
                    selectedRole === "student" && styles.roleSegmentTextActive,
                  ]}
                >
                  Aluno
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleSegmentBtn,
                  selectedRole === "teacher" && styles.roleSegmentBtnActive,
                ]}
                onPress={() => handleSelectRole("teacher")}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.roleSegmentText,
                    selectedRole === "teacher" && styles.roleSegmentTextActive,
                  ]}
                >
                  Professor
                </Text>
              </TouchableOpacity>
            </View>

            <InputCustom
              label="NOME COMPLETO"
              value={nome}
              onChangeText={(text) => {
                setNome(text);
                setErrorMessage(null);
              }}
              placeholder="Seu nome completo"
              autoCapitalize="words"
              icon={<User size={16} color="#a69abf" />}
            />

            <InputCustom
              label="E-MAIL INSTITUCIONAL"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setErrorMessage(null);
              }}
              placeholder={
                selectedRole === "teacher"
                  ? "nome@portalcci.com.br"
                  : "nome@faculdadecci.com.br"
              }
              keyboardType="email-address"
              icon={<Mail size={16} color="#a69abf" />}
            />

            {selectedRole === "student" && (
              <View style={styles.turmaSelectorBox}>
                <Text style={styles.turmaLabel}>TURMA (ADS)</Text>
                <View style={styles.turmaChipsRow}>
                  {TURMAS_OPTIONS.map((turma) => {
                    const isSelected = selectedTurma === turma;
                    return (
                      <TouchableOpacity
                        key={turma}
                        style={[
                          styles.turmaChip,
                          isSelected && styles.turmaChipActive,
                        ]}
                        onPress={() => setSelectedTurma(turma)}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.turmaChipText,
                            isSelected && styles.turmaChipTextActive,
                          ]}
                        >
                          {turma}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            <InputCustom
              label="SENHA"
              value={senha}
              onChangeText={(text) => {
                setSenha(text);
                setErrorMessage(null);
              }}
              placeholder="Mínimo de 6 caracteres"
              secureTextEntry
              icon={<Lock size={16} color="#a69abf" />}
            />

            <InputCustom
              label="CONFIRMAR SENHA"
              value={confirmarSenha}
              onChangeText={(text) => {
                setConfirmarSenha(text);
                setErrorMessage(null);
              }}
              placeholder="Repita sua senha"
              secureTextEntry
              icon={<Lock size={16} color="#a69abf" />}
              errorMessage={errorMessage}
            />

            <ButtonCustom
              title="Cadastrar"
              onPress={handleRegister}
              loading={loading}
              style={styles.submitBtn}
            />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Já possui conta? </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => router.back()}
              >
                <Text style={styles.footerLink}>Entrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
