import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Users,
  AlertTriangle,
  GraduationCap,
  Search,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { avatars3DData } from "../../data/mockData";
import { InputCustom } from "../../components/InputCustom";
import { styles } from "./styles";

type TurmaFilter = "all" | "ADS 1" | "ADS 2" | "ADS 3" | "ADS 4" | "ADS 5";

interface TurmaInfo {
  id: TurmaFilter;
  label: string;
}

const turmasList: TurmaInfo[] = [
  { id: "all", label: "Todas as Turmas" },
  { id: "ADS 1", label: "ADS 1" },
  { id: "ADS 2", label: "ADS 2" },
  { id: "ADS 3", label: "ADS 3" },
  { id: "ADS 4", label: "ADS 4" },
  { id: "ADS 5", label: "ADS 5" },
];

export function TelaPainelProfessor() {
  const { classStudents } = useApp();

  // Seleção de Turma (ADS 1 a 5 ou Todas)
  const [selectedTurma, setSelectedTurma] = useState<TurmaFilter>("all");

  // Filtros de Frequência e Busca
  const [filterMode, setFilterMode] = useState<"all" | "infrequent" | "frequent">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Alunos pertencentes à turma selecionada
  const studentsOfTurma = classStudents.filter((student) => {
    if (selectedTurma === "all") return true;
    return student.turma === selectedTurma;
  });

  // Métricas da Turma Selecionada
  const totalTurmaStudents = studentsOfTurma.length;
  const infrequentStudents = studentsOfTurma.filter((s) => s.lastActiveDaysAgo > 7);
  const frequentStudents = studentsOfTurma.filter((s) => s.lastActiveDaysAgo <= 7);
  const frequencyRate =
    totalTurmaStudents > 0
      ? Math.round((frequentStudents.length / totalTurmaStudents) * 100)
      : 100;

  // Filtragem final com busca e modo de frequência
  const filteredStudents = studentsOfTurma.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterMode === "infrequent") {
      return student.lastActiveDaysAgo > 7;
    }
    if (filterMode === "frequent") {
      return student.lastActiveDaysAgo <= 7;
    }
    return true;
  });

  const getAvatarImage = (avatarId: number, studentLevel: number) => {
    const unlockedAvatars = avatars3DData.filter((a) => a.levelRequired <= studentLevel);
    const matched = unlockedAvatars.find((a) => a.id === avatarId);
    if (matched) return matched.image;
    const highestUnlocked = unlockedAvatars[unlockedAvatars.length - 1];
    return highestUnlocked ? highestUnlocked.image : avatars3DData[0].image;
  };

  const currentTurmaMeta =
    turmasList.find((t) => t.id === selectedTurma) || turmasList[0];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Limpo do Docente */}
      <LinearGradient
        colors={["#2b135e", "#1b0d3e", "#12082b"]}
        style={styles.headerHero}
      >
        <View style={styles.headerTopRow}>
          <View style={styles.badgeDocente}>
            <GraduationCap size={13} color="#facc15" />
            <Text style={styles.badgeDocenteText}>PAINEL DO DOCENTE · FACULDADE CCI</Text>
          </View>
        </View>

        <Text style={styles.headerTitle}>Gestão de Turmas & Frequência</Text>
        <Text style={styles.headerSubtitle}>
          Análise e Desenvolvimento de Sistemas · Acompanhamento por Turma
        </Text>

        {/* Métricas Rápidas de Frequência da Turma Selecionada */}
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Users size={16} color="#38bdf8" />
            <Text style={styles.kpiValue}>{totalTurmaStudents}</Text>
            <Text style={styles.kpiLabel}>ALUNOS</Text>
          </View>

          <View style={styles.kpiCard}>
            <CheckCircle2 size={16} color="#4ade80" />
            <Text style={styles.kpiValue}>{frequentStudents.length}</Text>
            <Text style={styles.kpiLabel}>FREQUENTES</Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              infrequentStudents.length > 0 && styles.kpiCardDanger,
            ]}
          >
            <AlertTriangle
              size={16}
              color={infrequentStudents.length > 0 ? "#f87171" : "#4ade80"}
            />
            <Text
              style={[
                styles.kpiValue,
                infrequentStudents.length > 0 && styles.kpiValueDanger,
              ]}
            >
              {infrequentStudents.length}
            </Text>
            <Text style={styles.kpiLabel}>EM RISCO (&gt;7d)</Text>
          </View>

          <View style={styles.kpiCard}>
            <Clock size={16} color="#facc15" />
            <Text style={styles.kpiValue}>{frequencyRate}%</Text>
            <Text style={styles.kpiLabel}>FREQ. MÉDIA</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Seção 1: Seleção de Turma (ADS 1 a 5) */}
      <View style={styles.turmaSection}>
        <View style={styles.sectionHeaderRow}>
          <Layers size={16} color="#a78bfa" />
          <Text style={styles.sectionTitle}>Selecione a Turma</Text>
        </View>
        <Text style={styles.sectionSubtitle}>
          Escolha uma turma para visualizar os alunos matriculados e o status de frequência:
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.turmaChipsContainer}
        >
          {turmasList.map((turma) => {
            const isSelected = selectedTurma === turma.id;
            const turmaStudentCount =
              turma.id === "all"
                ? classStudents.length
                : classStudents.filter((s) => s.turma === turma.id).length;
            const turmaInfrequentCount =
              turma.id === "all"
                ? classStudents.filter((s) => s.lastActiveDaysAgo > 7).length
                : classStudents.filter(
                    (s) => s.turma === turma.id && s.lastActiveDaysAgo > 7
                  ).length;

            return (
              <TouchableOpacity
                key={turma.id}
                style={[
                  styles.turmaCard,
                  isSelected && styles.turmaCardSelected,
                ]}
                onPress={() => setSelectedTurma(turma.id)}
                activeOpacity={0.8}
              >
                <View style={styles.turmaCardTop}>
                  <Text
                    style={[
                      styles.turmaCardLabel,
                      isSelected && styles.turmaCardLabelSelected,
                    ]}
                  >
                    {turma.label}
                  </Text>
                  {turmaInfrequentCount > 0 && (
                    <View style={styles.turmaAlertDot}>
                      <Text style={styles.turmaAlertDotText}>
                        {turmaInfrequentCount}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.turmaCardFooter}>
                  <Users
                    size={11}
                    color={isSelected ? "#e9d5ff" : "#94a3b8"}
                  />
                  <Text
                    style={[
                      styles.turmaCardCountText,
                      isSelected && styles.turmaCardCountTextSelected,
                    ]}
                  >
                    {turmaStudentCount} {turmaStudentCount === 1 ? "aluno" : "alunos"}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Banner Informativo da Turma Ativa */}
      <View style={styles.turmaBanner}>
        <View style={styles.turmaBannerIconBox}>
          <Layers size={16} color="#c4b5fd" />
        </View>
        <View style={styles.turmaBannerMeta}>
          <Text style={styles.turmaBannerTitle}>
            Turma: {currentTurmaMeta.label}
          </Text>
          <Text style={styles.turmaBannerDesc}>
            {totalTurmaStudents} {totalTurmaStudents === 1 ? "aluno matriculado" : "alunos matriculados"}
          </Text>
        </View>
      </View>

      {/* Seção 2: Busca e Filtros de Frequência */}
      <View style={styles.searchAndFiltersSection}>
        <InputCustom
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={`Buscar alunos em ${currentTurmaMeta.label}...`}
          icon={<Search size={15} color="#94a3b8" />}
          style={styles.searchInputCustom}
        />

        <View style={styles.filterPillsRow}>
          <TouchableOpacity
            style={[
              styles.filterPill,
              filterMode === "all" && styles.filterPillActive,
            ]}
            onPress={() => setFilterMode("all")}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterPillText,
                filterMode === "all" && styles.filterPillTextActive,
              ]}
            >
              Todos ({totalTurmaStudents})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterPill,
              filterMode === "infrequent" && styles.filterPillDangerActive,
            ]}
            onPress={() => setFilterMode("infrequent")}
            activeOpacity={0.7}
          >
            <AlertTriangle
              size={12}
              color={filterMode === "infrequent" ? "#ffffff" : "#f87171"}
            />
            <Text
              style={[
                styles.filterPillText,
                filterMode === "infrequent" && styles.filterPillDangerTextActive,
              ]}
            >
              Infrequentes ({infrequentStudents.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterPill,
              filterMode === "frequent" && styles.filterPillSuccessActive,
            ]}
            onPress={() => setFilterMode("frequent")}
            activeOpacity={0.7}
          >
            <CheckCircle2
              size={12}
              color={filterMode === "frequent" ? "#ffffff" : "#4ade80"}
            />
            <Text
              style={[
                styles.filterPillText,
                filterMode === "frequent" && styles.filterPillSuccessTextActive,
              ]}
            >
              Frequentes ({frequentStudents.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Seção 3: Lista de Alunos e Visualização de Frequência */}
      <View style={styles.studentsListSection}>
        {filteredStudents.length === 0 ? (
          <View style={styles.emptyStateBox}>
            <Users size={32} color="#64748b" />
            <Text style={styles.emptyStateTitle}>Nenhum aluno encontrado</Text>
            <Text style={styles.emptyStateDesc}>
              Ajuste o termo de busca ou selecione outro filtro de frequência para visualizar os alunos.
            </Text>
          </View>
        ) : (
          filteredStudents.map((student) => {
            const isInfrequent = student.lastActiveDaysAgo > 7;

            return (
              <View
                key={student.id}
                style={[
                  styles.studentCard,
                  isInfrequent && styles.studentCardInfrequent,
                ]}
              >
                <View style={styles.studentCardTopRow}>
                  <Image
                    source={getAvatarImage(student.avatarId, student.level)}
                    style={styles.studentAvatar}
                    resizeMode="cover"
                  />

                  <View style={styles.studentMainMeta}>
                    <View style={styles.studentNameLine}>
                      <Text style={styles.studentName}>{student.name}</Text>
                      {isInfrequent && (
                        <View style={styles.badgeDangerMini}>
                          <AlertTriangle size={10} color="#ef4444" />
                          <Text style={styles.badgeDangerMiniText}>
                            &gt;7d sem acesso
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.studentEmail}>{student.email}</Text>

                    {/* Chips de Turma e Frequência */}
                    <View style={styles.studentChipsRow}>
                      <View style={styles.studentTurmaBadge}>
                        <Text style={styles.studentTurmaBadgeText}>
                          {student.turma}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.frequencyStatusBadge,
                          isInfrequent
                            ? styles.frequencyStatusBadgeDanger
                            : styles.frequencyStatusBadgeSuccess,
                        ]}
                      >
                        {isInfrequent ? (
                          <AlertTriangle size={11} color="#f87171" />
                        ) : (
                          <CheckCircle2 size={11} color="#4ade80" />
                        )}
                        <Text
                          style={[
                            styles.frequencyStatusBadgeText,
                            isInfrequent
                              ? styles.frequencyStatusBadgeTextDanger
                              : styles.frequencyStatusBadgeTextSuccess,
                          ]}
                        >
                          {isInfrequent
                            ? `Infrequente (${student.lastActiveDaysAgo} dias sem acesso)`
                            : student.lastActiveDaysAgo === 0
                            ? "Frequente (Ativo hoje)"
                            : student.lastActiveDaysAgo === 1
                            ? "Frequente (Ativo ontem)"
                            : `Frequente (Ativo há ${student.lastActiveDaysAgo} dias)`}
                        </Text>
                      </View>

                      <View style={styles.studentXpBadge}>
                        <Text style={styles.studentXpBadgeText}>
                          Nv. {student.level} · {student.xp.toLocaleString("pt-BR")} XP
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Nota / Observação Pedagógica */}
                {student.notes && (
                  <View style={styles.studentNotesBox}>
                    <Text style={styles.studentNotesText}>
                      Observação: {student.notes}
                    </Text>
                  </View>
                )}
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}
