import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Platform,
} from "react-native";
import { HeartCrack, Clock, BookOpen, Home, X } from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { ButtonCustom } from "../ButtonCustom";
import { styles } from "./styles";

export function OutOfLivesModal() {
  const {
    showOutOfLivesModal,
    setShowOutOfLivesModal,
    rechargeHoursRemaining,
    setCurrentTab,
  } = useApp();

  if (!showOutOfLivesModal) return null;

  return (
    <Modal
      visible={showOutOfLivesModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowOutOfLivesModal(false)}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setShowOutOfLivesModal(false)}
          >
            <X size={18} color="#ffffff" />
          </TouchableOpacity>

          {/* Broken Heart Icon */}
          <View style={styles.iconBox}>
            <HeartCrack size={42} color="#ef4444" />
          </View>

          <Text style={styles.title}>Vidas Esgotadas!</Text>
          <Text style={styles.subtitle}>
            Você perdeu todos os seus 3 corações nos desafios. É hora de fazer uma pausa para recarregar as baterias mentais!
          </Text>

          {/* Recharge Countdown Box */}
          <View style={styles.timerCard}>
            <View style={styles.timerHeader}>
              <Clock size={16} color="#f87171" />
              <Text style={styles.timerHeaderTitle}>TEMPO DE RECARGA</Text>
            </View>
            <Text style={styles.timerValue}>{rechargeHoursRemaining}</Text>
            <Text style={styles.timerSubtext}>
              Seus 3 corações serão totalmente restaurados para novas tentativas.
            </Text>
          </View>

          {/* Study Suggestion Box */}
          <View style={styles.tipBox}>
            <BookOpen size={16} color="#ffd700" />
            <Text style={styles.tipText}>
              Dica: Enquanto espera, você pode revisar a teoria no{" "}
              <Text style={styles.tipBoldText}>Guia de Estudos</Text> sem gastar vidas!
            </Text>
          </View>

          {/* Actions with Reusable ButtonCustom */}
          <ButtonCustom
            title="Voltar para o Início"
            variant="primary"
            icon={<Home size={16} color="#ffffff" />}
            onPress={() => {
              setShowOutOfLivesModal(false);
              setCurrentTab("home");
            }}
            style={styles.modalActionBtn}
          />
        </View>
      </View>
    </Modal>
  );
}
