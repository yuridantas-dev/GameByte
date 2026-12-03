import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  Platform,
} from "react-native";
import {
  Zap,
  Target,
  Trophy,
  Flame,
  LogOut,
  Award,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Sparkles,
  Eye,
  X,
  Heart,
  Clock,
  GraduationCap,
  BookOpen,
  Users,
  HelpCircle,
  Plus,
  Mail,
  AlertTriangle,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useApp } from "../../hooks/useApp";
import { Avatar3D } from "../../types";
import { HeartDisplay } from "../../components/HeartDisplay";
import { ButtonCustom } from "../../components/ButtonCustom";
import { styles } from "./styles";

export function TelaPerfil() {
  const {
    levelInfo,
    setSelectedAvatarId,
    lives,
    maxLives,
    rechargeHoursRemaining,
    logout,
    userRole,
    setUserRole,
    setCurrentTab,
    classStudents,
  } = useApp();

  const [activeProfileTab, setActiveProfileTab] = useState<"avatars" | "badges" | "lives">("lives");
  const [activeTeacherTab, setActiveTeacherTab] = useState<"turmas" | "institucional">("turmas");
  const [inspectAvatar, setInspectAvatar] = useState<Avatar3D | null>(null);

  // ==================== VISÃO EXCLUSIVA DO PROFESSOR ====================
  if (userRole === "teacher") {
    const infrequentCount = classStudents.filter((s) => s.lastActiveDaysAgo > 7).length;
    const frequentCount = classStudents.filter((s) => s.lastActiveDaysAgo <= 7).length;
    const frequencyRate = classStudents.length > 0 ? Math.round((frequentCount / classStudents.length) * 100) : 100;

    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Card de Identidade do Docente */}
        <View style={styles.teacherProfileCard}>
          <LinearGradient
            colors={["#2b135e", "#190c38"]}
            style={styles.teacherCardGradient}
          >
            <View style={styles.teacherHeaderRow}>
              {/* Avatar Acadêmico com Badge de Docente */}
              <View style={styles.teacherAvatarBox}>
                <GraduationCap size={36} color="#facc15" />
                <View style={styles.teacherStatusDot} />
              </View>

              <View style={styles.teacherMetaCol}>
                <View style={styles.teacherNameRow}>
                  <Text style={styles.teacherName}>Prof. Me. Rodrigo Medeiros</Text>
                  <ShieldCheck size={16} color="#4ade80" />
                </View>
                <Text style={styles.teacherRoleTitle}>Docente Titular · Faculdade CCI</Text>
                <Text style={styles.teacherDepartment}>
                  Deptº de Tecnologia e Desenvolvimento de Sistemas (ADS)
                </Text>

                <View style={styles.teacherBadgesRow}>
                  <View style={styles.teacherBadgePill}>
                    <Text style={styles.teacherBadgePillText}>Matrícula: DOC-2024-089</Text>
                  </View>
                  <View style={[styles.teacherBadgePill, styles.teacherBadgePillActive]}>
                    <Text style={styles.teacherBadgePillActiveText}>Semestre 2026.1</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Email Institucional */}
            <View style={styles.teacherEmailBox}>
              <Mail size={13} color="#a78bfa" />
              <Text style={styles.teacherEmailText}>professor@portalcci.com.br</Text>
            </View>
          </LinearGradient>
        </View>

        {/* 2. KPIs Acadêmicos */}
        <View style={styles.teacherKpiGrid}>
          <View style={styles.teacherKpiItem}>
            <Users size={16} color="#38bdf8" />
            <Text style={styles.teacherKpiValue}>{classStudents.length}</Text>
            <Text style={styles.teacherKpiLabel}>TOTAL ALUNOS</Text>
          </View>

          <View style={styles.teacherKpiItem}>
            <BookOpen size={16} color="#a78bfa" />
            <Text style={styles.teacherKpiValue}>05</Text>
            <Text style={styles.teacherKpiLabel}>TURMAS (ADS)</Text>
          </View>

          <View style={styles.teacherKpiItem}>
            <AlertTriangle size={16} color={infrequentCount > 0 ? "#f87171" : "#4ade80"} />
            <Text style={[styles.teacherKpiValue, infrequentCount > 0 && styles.dangerBoldText]}>
              {infrequentCount}
            </Text>
            <Text style={styles.teacherKpiLabel}>EM RISCO (&gt;7d)</Text>
          </View>

          <View style={styles.teacherKpiItem}>
            <CheckCircle2 size={16} color="#4ade80" />
            <Text style={styles.teacherKpiValue}>{frequencyRate}%</Text>
            <Text style={styles.teacherKpiLabel}>FREQ. MÉDIA</Text>
          </View>
        </View>

        {/* 3. Seletor de Abas do Perfil Docente */}
        <View style={styles.tabSelector}>
          <TouchableOpacity
            style={[
              styles.tabSelectorBtn,
              activeTeacherTab === "turmas" && styles.tabSelectorBtnActive,
            ]}
            onPress={() => setActiveTeacherTab("turmas")}
            activeOpacity={0.7}
          >
            <BookOpen
              size={13}
              color={activeTeacherTab === "turmas" ? "#ffffff" : "#a69abf"}
            />
            <Text
              style={[
                styles.tabSelectorText,
                activeTeacherTab === "turmas" && styles.tabSelectorTextActive,
              ]}
            >
              Turmas & Disciplinas
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabSelectorBtn,
              activeTeacherTab === "institucional" && styles.tabSelectorBtnActive,
            ]}
            onPress={() => setActiveTeacherTab("institucional")}
            activeOpacity={0.7}
          >
            <ShieldCheck
              size={13}
              color={activeTeacherTab === "institucional" ? "#ffffff" : "#a69abf"}
            />
            <Text
              style={[
                styles.tabSelectorText,
                activeTeacherTab === "institucional" && styles.tabSelectorTextActive,
              ]}
            >
              Institucional
            </Text>
          </TouchableOpacity>
        </View>

        {/* ==================== ABA 1: TURMAS ==================== */}
        {activeTeacherTab === "turmas" && (
          <View style={styles.tabContentBox}>
            <Text style={styles.sectionHeaderTitle}>Turmas sob Responsabilidade (ADS)</Text>
            <Text style={styles.sectionHeaderDesc}>
              Acompanhamento de turmas e alunos matriculados no semestre 2026.1:
            </Text>

            {(["ADS 1", "ADS 2", "ADS 3", "ADS 4", "ADS 5"] as const).map((turmaName) => {
              const turmaCount = classStudents.filter((s) => s.turma === turmaName).length;
              const infrequentCount = classStudents.filter(
                (s) => s.turma === turmaName && s.lastActiveDaysAgo > 7
              ).length;

              return (
                <View key={turmaName} style={styles.disciplineCard}>
                  <View style={styles.disciplineTopRow}>
                    <View style={styles.disciplineIconBox}>
                      <BookOpen size={16} color="#a78bfa" />
                    </View>
                    <View style={styles.disciplineMeta}>
                      <Text style={styles.disciplineName}>{turmaName}</Text>
                      <Text style={styles.disciplineDetails}>
                        {turmaCount} {turmaCount === 1 ? "aluno matriculado" : "alunos matriculados"}
                      </Text>
                    </View>
                    {infrequentCount > 0 ? (
                      <View style={styles.disciplineHoursBadge}>
                        <Text style={styles.dangerBoldText}>
                          {infrequentCount} em risco
                        </Text>
                      </View>
                    ) : (
                      <View style={styles.disciplineHoursBadge}>
                        <Text style={styles.disciplineHoursText}>
                          100% frequente
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* ==================== ABA 2: INSTITUCIONAL ==================== */}
        {activeTeacherTab === "institucional" && (
          <View style={styles.tabContentBox}>
            <Text style={styles.sectionHeaderTitle}>Credenciais & Vínculo Institucional</Text>
            <Text style={styles.sectionHeaderDesc}>
              Informações oficiais do corpo docente registradas na Faculdade CCI:
            </Text>

            <View style={styles.institutionalInfoCard}>
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Instituição:</Text>
                <Text style={styles.institutionalValue}>Faculdade CCI - Samambaia / DF</Text>
              </View>
              <View style={styles.institutionalDivider} />
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Curso Vinculado:</Text>
                <Text style={styles.institutionalValue}>Análise e Desenvolvimento de Sistemas (ADS)</Text>
              </View>
              <View style={styles.institutionalDivider} />
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Coordenação:</Text>
                <Text style={styles.institutionalValue}>Prof. Me. Anderson Silva</Text>
              </View>
              <View style={styles.institutionalDivider} />
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Regime de Trabalho:</Text>
                <Text style={styles.institutionalValue}>Horista / 20 Horas Semanais</Text>
              </View>
              <View style={styles.institutionalDivider} />
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Autenticação MFA:</Text>
                <Text style={styles.institutionalValueSuccess}>Ativo via Microsoft 365 Docente</Text>
              </View>
              <View style={styles.institutionalDivider} />
              <View style={styles.institutionalRow}>
                <Text style={styles.institutionalLabel}>Suporte de TI:</Text>
                <Text style={styles.institutionalValueLink}>ti@faculdadecci.com.br</Text>
              </View>
            </View>
          </View>
        )}

        {/* Ações do Docente no Rodapé */}
        <ButtonCustom
          title="Acessar Painel do Docente"
          variant="secondary"
          onPress={() => setCurrentTab("teacher")}
          icon={<GraduationCap size={16} color="#facc15" />}
          style={styles.teacherAdminBtn}
        />

        <ButtonCustom
          title="Sair da Conta"
          variant="danger"
          onPress={logout}
          icon={<LogOut size={16} color="#f87171" />}
          style={styles.logoutBtn}
        />
      </ScrollView>
    );
  }

  // ==================== VISÃO EXCLUSIVA DO ALUNO ====================
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. Main Profile Card with 3D Avatar */}
      <View style={styles.profileCard}>
        <View style={styles.profileHeaderRow}>
          {/* Avatar Display */}
          <View
            style={[
              styles.avatar3DBox,
              { borderColor: levelInfo.currentAvatar.accentColor },
            ]}
          >
            <Image
              source={levelInfo.currentAvatar.image}
              style={styles.avatar3DImage}
              resizeMode="cover"
            />
            <View
              style={[
                styles.avatarLevelBadge,
                { backgroundColor: levelInfo.currentAvatar.accentColor },
              ]}
            >
              <Text style={styles.avatarLevelBadgeText}>NV. {levelInfo.level}</Text>
            </View>
          </View>

          <View style={styles.profileMeta}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>Marina Silva</Text>
              <Sparkles size={16} color="#f8c662" />
            </View>
            <Text style={styles.studentCourseText}>
              Análise e Desenvolvimento de Sistemas
            </Text>
            <Text style={styles.studentEmailText}>
              marina.silva@faculdadecci.com.br
            </Text>

            <View style={styles.profileMetaActions}>
              {/* Quick Heart Pill */}
              <TouchableOpacity
                style={styles.livesMiniPill}
                onPress={() => setActiveProfileTab("lives")}
                activeOpacity={0.7}
              >
                <Heart size={11} color="#ef4444" fill="#ef4444" />
                <Text style={styles.livesMiniText}>
                  {lives.toFixed(1).replace(".0", "")} / {maxLives} Vidas
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 2. Interactive Level Progress Bar Card (Contagem Cumulativa de XP) */}
        <View style={styles.levelProgressSection}>
          <View style={styles.levelHeaderRow}>
            <View style={styles.levelPillActive}>
              <Text style={styles.levelPillActiveText}>NÍVEL {levelInfo.level}</Text>
            </View>
            <Text style={styles.nextLevelGoalText}>
              Meta: {levelInfo.levelMaxXp.toLocaleString("pt-BR")} XP (Nível {levelInfo.level + 1})
            </Text>
          </View>

          {/* Big Progress Bar */}
          <View style={styles.mainProgressBarTrack}>
            <LinearGradient
              colors={levelInfo.currentAvatar.borderGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.mainProgressBarFill, { width: `${levelInfo.progressPercent}%` }]}
            />
          </View>

          <View style={styles.levelFooterRow}>
            <Text style={styles.levelProgressLabel}>
              {levelInfo.totalXp.toLocaleString("pt-BR")} / {levelInfo.levelMaxXp.toLocaleString("pt-BR")} XP ({levelInfo.progressPercent}%)
            </Text>
            <Text style={styles.levelRemainingLabel}>
              {levelInfo.levelMaxXp - levelInfo.totalXp > 0
                ? `Faltam ${(levelInfo.levelMaxXp - levelInfo.totalXp).toLocaleString("pt-BR")} XP para subir!`
                : "Pronto para o próximo nível!"}
            </Text>
          </View>
        </View>

        {/* 3. Profile Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <View style={[styles.statIconBox, { backgroundColor: "#443475" }]}>
              <Target size={16} color="#ae9aff" />
            </View>
            <Text style={styles.statBoxLabel}>MISSÕES</Text>
            <Text style={styles.statBoxValue}>18</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIconBox, { backgroundColor: "#55472a" }]}>
              <Trophy size={16} color="#f6c768" />
            </View>
            <Text style={styles.statBoxLabel}>BADGES</Text>
            <Text style={styles.statBoxValue}>05</Text>
          </View>

          <View style={styles.statBox}>
            <View style={[styles.statIconBox, { backgroundColor: "#55304c" }]}>
              <Flame size={16} color="#ff9b73" fill="#ff9b73" />
            </View>
            <Text style={styles.statBoxLabel}>STREAK</Text>
            <Text style={styles.statBoxValue}>12 dias</Text>
          </View>
        </View>
      </View>

      {/* Segmented Tabs Navigation */}
      <View style={styles.tabSelector}>
        <TouchableOpacity
          style={[
            styles.tabSelectorBtn,
            activeProfileTab === "lives" && styles.tabSelectorBtnActive,
          ]}
          onPress={() => setActiveProfileTab("lives")}
          activeOpacity={0.7}
        >
          <Heart
            size={13}
            color={activeProfileTab === "lives" ? "#ef4444" : "#a69abf"}
            fill={activeProfileTab === "lives" ? "#ef4444" : "transparent"}
          />
          <Text
            style={[
              styles.tabSelectorText,
              activeProfileTab === "lives" && styles.tabSelectorTextActive,
            ]}
          >
            Vidas & Status
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabSelectorBtn,
            activeProfileTab === "badges" && styles.tabSelectorBtnActive,
          ]}
          onPress={() => setActiveProfileTab("badges")}
          activeOpacity={0.7}
        >
          <Trophy
            size={13}
            color={activeProfileTab === "badges" ? "#ffffff" : "#a69abf"}
          />
          <Text
            style={[
              styles.tabSelectorText,
              activeProfileTab === "badges" && styles.tabSelectorTextActive,
            ]}
          >
            Conquistas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabSelectorBtn,
            activeProfileTab === "avatars" && styles.tabSelectorBtnActive,
          ]}
          onPress={() => setActiveProfileTab("avatars")}
          activeOpacity={0.7}
        >
          <Sparkles
            size={13}
            color={activeProfileTab === "avatars" ? "#ffffff" : "#a69abf"}
          />
          <Text
            style={[
              styles.tabSelectorText,
              activeProfileTab === "avatars" && styles.tabSelectorTextActive,
            ]}
          >
            Avatares 3D
          </Text>
        </TouchableOpacity>
      </View>

      {/* ==================== TAB 1: AVATARES 3D ==================== */}
      {activeProfileTab === "avatars" && (
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Coleção de Avatares 3D ({levelInfo.unlockedAvatars.length}/{levelInfo.allAvatars.length})
            </Text>
            <Text style={styles.sectionSubtitle}>
              Toque em qualquer avatar para ver em tela cheia com seus atributos e história
            </Text>
          </View>

          {/* Avatars Grid */}
          <View style={styles.avatarsGrid}>
            {levelInfo.allAvatars.map((avatar) => {
              const isUnlocked = levelInfo.level >= avatar.levelRequired;
              const isSelected = levelInfo.currentAvatar.id === avatar.id;

              return (
                <TouchableOpacity
                  key={avatar.id}
                  style={[
                    styles.avatarCard,
                    isSelected && styles.avatarCardSelected,
                    !isUnlocked && styles.avatarCardLocked,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setInspectAvatar(avatar)}
                >
                  <View
                    style={[
                      styles.avatarCardImageWrapper,
                      { borderColor: avatar.accentColor },
                    ]}
                  >
                    <Image
                      source={avatar.image}
                      style={styles.avatarCardImage}
                      resizeMode="cover"
                    />

                    {!isUnlocked && (
                      <View style={styles.lockedBadge}>
                        <Lock size={14} color="#ffffff" />
                      </View>
                    )}

                    {isSelected && (
                      <View style={styles.selectedBadge}>
                        <CheckCircle2 size={12} color="#ffffff" />
                      </View>
                    )}
                  </View>

                  <Text style={styles.avatarCardName} numberOfLines={1}>
                    {avatar.name}
                  </Text>
                  <Text style={styles.avatarCardTag}>{avatar.tag}</Text>

                  {isUnlocked ? (
                    <TouchableOpacity
                      style={[
                        styles.equipButton,
                        isSelected ? styles.equipButtonActive : styles.equipButtonInactive,
                      ]}
                      onPress={(e) => {
                        e.stopPropagation();
                        setSelectedAvatarId(avatar.id);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.equipButtonText,
                          isSelected && styles.equipButtonTextActive,
                        ]}
                      >
                        {isSelected ? "EQUIPADO" : "EQUIPAR"}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.lockedRequirementBox}>
                      <Text style={styles.lockedRequirementText}>
                        Nv. {avatar.levelRequired} ({((avatar.levelRequired - 1) * 2000).toLocaleString("pt-BR")} XP)
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* ==================== TAB 2: CONQUISTAS ==================== */}
      {activeProfileTab === "badges" && (
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Suas Conquistas</Text>
            <Text style={styles.sectionSubtitle}>
              Troféus e insígnias conquistadas na sua jornada como dev
            </Text>
          </View>

          <View style={styles.badgesList}>
            <View style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: "#4c2882" }]}>
                <Award size={20} color="#c4b2ff" />
              </View>
              <View style={styles.flexItem}>
                <Text style={styles.badgeName}>Primeiro Desafio</Text>
                <Text style={styles.badgeDesc}>Concluiu a primeira fase de Lógica de Programação</Text>
              </View>
              <ShieldCheck size={18} color="#4ade80" />
            </View>

            <View style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: "#3a4a28" }]}>
                <Flame size={20} color="#a3e635" />
              </View>
              <View style={styles.flexItem}>
                <Text style={styles.badgeName}>Fogo nos Estudos</Text>
                <Text style={styles.badgeDesc}>12 dias consecutivos de login e exercícios</Text>
              </View>
              <ShieldCheck size={18} color="#4ade80" />
            </View>

            <View style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: "#2e3b5e" }]}>
                <Zap size={20} color="#60a5fa" />
              </View>
              <View style={styles.flexItem}>
                <Text style={styles.badgeName}>Caçador de Bugs</Text>
                <Text style={styles.badgeDesc}>Encontrou o erro no terminal na primeira tentativa</Text>
              </View>
              <ShieldCheck size={18} color="#4ade80" />
            </View>

            <View style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: "#52243d" }]}>
                <Heart size={20} color="#f43f5e" fill="#f43f5e" />
              </View>
              <View style={styles.flexItem}>
                <Text style={styles.badgeName}>Sobrevivente Focado</Text>
                <Text style={styles.badgeDesc}>Completou uma trilha com os 3 corações intactos</Text>
              </View>
              <ShieldCheck size={18} color="#4ade80" />
            </View>

            <View style={styles.badgeItem}>
              <View style={[styles.badgeIcon, { backgroundColor: "#4c3a1e" }]}>
                <Trophy size={20} color="#fbbf24" />
              </View>
              <View style={styles.flexItem}>
                <Text style={styles.badgeName}>Mestre de Nível</Text>
                <Text style={styles.badgeDesc}>Alcançou o nível 3 acumulando mais de 4.000 XP</Text>
              </View>
              <ShieldCheck size={18} color="#4ade80" />
            </View>
          </View>
        </View>
      )}

      {/* ==================== TAB 3: VIDAS & STATUS ==================== */}
      {activeProfileTab === "lives" && (
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sistema de Vidas</Text>
            <Text style={styles.sectionSubtitle}>
              Mantenha o foco nos desafios para não perder seus corações
            </Text>
          </View>

          {/* Big Lives Status Card */}
          <View style={styles.livesCard}>
            <View style={styles.livesCardHeader}>
              <View>
                <Text style={styles.livesCardTitle}>Status dos Corações</Text>
                <Text style={styles.livesCardSubtitle}>
                  {lives >= 3
                    ? "Vida Cheia! Pronto para enfrentar qualquer desafio."
                    : lives > 0
                    ? "Cuidado! Vidas consumidas por erros recentes."
                    : "Sem vidas! Aguarde a recarga para voltar a jogar."}
                </Text>
              </View>
              <HeartDisplay lives={lives} size={24} />
            </View>

            <View style={styles.livesCountRow}>
              <Text style={styles.livesCountNumber}>{lives.toFixed(1).replace(".0", "")}</Text>
              <Text style={styles.livesCountMax}>/ {maxLives} Corações</Text>
            </View>

            {/* Recharge Timer Box */}
            <View style={styles.rechargeBox}>
              <Clock size={16} color="#fca5a5" />
              <View style={styles.flexItem}>
                <Text style={styles.rechargeBoxTitle}>Recarga de Vidas Automática</Text>
                <Text style={styles.rechargeBoxDesc}>
                  Tempo estimado para restauração completa: <Text style={styles.whiteBoldText}>{rechargeHoursRemaining}</Text>
                </Text>
              </View>
            </View>

            {/* Rule Explanations */}
            <View style={styles.livesRulesList}>
              <View style={styles.livesRuleItem}>
                <Text style={styles.livesRuleDot}>•</Text>
                <Text style={styles.livesRuleText}>
                  Cada usuário inicia com <Text style={styles.whiteBoldText}>3 corações cheios</Text>.
                </Text>
              </View>
              <View style={styles.livesRuleItem}>
                <Text style={styles.livesRuleDot}>•</Text>
                <Text style={styles.livesRuleText}>
                  Erros em mini-games (ordenação, caça ao bug ou quiz) consomem <Text style={styles.dangerBoldText}>meio coração (-0.5 vida)</Text>.
                </Text>
              </View>
              <View style={styles.livesRuleItem}>
                <Text style={styles.livesRuleDot}>•</Text>
                <Text style={styles.livesRuleText}>
                  Ao zerar todas as vidas, o app solicita uma pausa de estudo de algumas horas para recarregar sua energia mental.
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Logout Action using ButtonCustom (Critério 4: Componentização) */}
      <ButtonCustom
        title="Sair da Conta"
        variant="danger"
        onPress={logout}
        icon={<LogOut size={16} color="#f87171" />}
        style={styles.logoutBtn}
      />

      {/* 3D Avatar Modal Inspection */}
      <Modal
        visible={inspectAvatar !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setInspectAvatar(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setInspectAvatar(null)}
            >
              <X size={18} color="#ffffff" />
            </TouchableOpacity>

            {inspectAvatar && (
              <View style={styles.modalBodyCentered}>
                {/* 3D Avatar Large Render */}
                <View
                  style={[
                    styles.modalAvatarBox,
                    { borderColor: inspectAvatar.accentColor },
                  ]}
                >
                  <Image
                    source={inspectAvatar.image}
                    style={styles.modalAvatarImage}
                    resizeMode="cover"
                  />
                  <View
                    style={[
                      styles.modalLevelTag,
                      { backgroundColor: inspectAvatar.accentColor },
                    ]}
                  >
                    <Text style={styles.modalLevelTagText}>
                      NÍVEL {inspectAvatar.levelRequired}
                    </Text>
                  </View>
                </View>

                <Text style={styles.modalAvatarName}>{inspectAvatar.name}</Text>
                <Text style={styles.modalAvatarTitle}>{inspectAvatar.title}</Text>
                <Text style={styles.modalAvatarDesc}>{inspectAvatar.description}</Text>

                {/* Lore & Story Box */}
                <View style={styles.modalLoreBox}>
                  <View style={styles.modalLoreHeader}>
                    <Sparkles size={14} color="#facc15" />
                    <Text style={styles.modalLoreTitle}>História do Personagem</Text>
                  </View>
                  <Text style={styles.modalLoreText}>{inspectAvatar.lore}</Text>

                  <View style={styles.modalPerkBadge}>
                    <ShieldCheck size={14} color="#4ade80" />
                    <Text style={styles.modalPerkText}>{inspectAvatar.perk}</Text>
                  </View>
                </View>

                {/* Equip Action Button in Modal (Critério 4: Componentização) */}
                {levelInfo.level >= inspectAvatar.levelRequired ? (
                  <ButtonCustom
                    title={
                      levelInfo.currentAvatar.id === inspectAvatar.id
                        ? "AVATAR JÁ EQUIPADO"
                        : "EQUIPAR ESTE AVATAR"
                    }
                    variant={levelInfo.currentAvatar.id === inspectAvatar.id ? "secondary" : "primary"}
                    onPress={() => {
                      setSelectedAvatarId(inspectAvatar.id);
                      setInspectAvatar(null);
                    }}
                    disabled={levelInfo.currentAvatar.id === inspectAvatar.id}
                    style={styles.modalEquipBtnCustom}
                  />
                ) : (
                  <View style={styles.modalLockedBox}>
                    <Lock size={15} color="#cbd5e1" />
                    <Text style={styles.modalLockedText}>
                      Bloqueado: requer Nível {inspectAvatar.levelRequired} ({((inspectAvatar.levelRequired - 1) * 2000).toLocaleString("pt-BR")} XP)
                    </Text>
                  </View>
                )}
              </View>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
