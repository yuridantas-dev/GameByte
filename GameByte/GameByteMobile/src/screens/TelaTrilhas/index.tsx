import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Platform,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowLeft,
  Lock,
  Check,
  Gamepad2,
  Crown,
  Play,
  X,
  Sparkles,
  Zap,
  ChevronRight,
  Code2,
  BrainCircuit,
  Wifi,
  ShieldCheck,
  Layers,
  Cloud,
  Cpu,
  GraduationCap,
  BookOpen,
  Lightbulb,
  Terminal,
  Bug,
  CheckCircle,
  AlertTriangle,
} from "lucide-react-native";
import { useApp } from "../../hooks/useApp";
import { tracksData, trackStagesData, quizQuestionsData } from "../../data/mockData";
import { Track, TrackStage } from "../../types";
import { HeartDisplay } from "../../components/HeartDisplay";
import { ButtonCustom } from "../../components/ButtonCustom";
import { getStageGameData, CodeBlock, BugHunterLine } from "../../data/gameData";
import { styles } from "./styles";

const { width: screenWidth } = Dimensions.get("window");
const isSmallDevice = screenWidth < 375;

export function TelaTrilhas() {
  const {
    selectedTrackId,
    setSelectedTrackId,
    unlockedStages,
    unlockNextStage,
    addXp,
    getTrackProgress,
    isTrackUnlocked,
    lives,
    loseLife,
    setShowOutOfLivesModal,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<"all" | "professional" | "fundamental">("all");
  const [activeStage, setActiveStage] = useState<TrackStage | null>(null);
  const [modalTab, setModalTab] = useState<"study" | "quiz">("study");

  // Game Sub-modes: "puzzle" (Montar Código) | "bug" (Caça ao Bug) | "quiz" (Quiz)
  const [gameSubMode, setGameSubMode] = useState<"puzzle" | "bug" | "quiz">("puzzle");

  // Code Puzzle state
  const [placedBlocks, setPlacedBlocks] = useState<CodeBlock[]>([]);
  const [availableBlocks, setAvailableBlocks] = useState<CodeBlock[]>([]);
  const [puzzleSuccess, setPuzzleSuccess] = useState(false);
  const [puzzleErrorMsg, setPuzzleErrorMsg] = useState<string | null>(null);

  // Bug Hunter state
  const [selectedBugLine, setSelectedBugLine] = useState<number | null>(null);
  const [bugSolved, setBugSolved] = useState(false);
  const [bugWrongFeedback, setBugWrongFeedback] = useState<string | null>(null);

  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizSuccess, setQuizSuccess] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [stageRewardClaimed, setStageRewardClaimed] = useState(false);

  const completedActivitiesCount =
    (puzzleSuccess ? 1 : 0) + (bugSolved ? 1 : 0) + (quizPassed ? 1 : 0);
  const allActivitiesCompleted = puzzleSuccess && bugSolved && quizPassed;

  const getNextPendingActivity = (): {
    mode: "puzzle" | "bug" | "quiz";
    label: string;
  } | null => {
    if (!puzzleSuccess) return { mode: "puzzle", label: "Ir para Montar Código" };
    if (!bugSolved) return { mode: "bug", label: "Ir para Caça ao Bug" };
    if (!quizPassed) return { mode: "quiz", label: "Ir para Quiz Tático" };
    return null;
  };

  const tryCompleteStage = (
    nextPuzzle: boolean,
    nextBug: boolean,
    nextQuiz: boolean
  ) => {
    if (
      nextPuzzle &&
      nextBug &&
      nextQuiz &&
      !stageRewardClaimed &&
      selectedTrackId &&
      activeStage
    ) {
      setStageRewardClaimed(true);
      unlockNextStage(selectedTrackId, activeStage.id);
      addXp(activeStage.xp);
    }
  };

  const selectedTrack = tracksData.find((t) => t.id === selectedTrackId);
  const stageGame =
    activeStage && selectedTrackId
      ? getStageGameData(selectedTrackId, activeStage.id, activeStage.title)
      : null;

  const initStageGames = (stage: TrackStage) => {
    if (!selectedTrackId) return;
    const game = getStageGameData(selectedTrackId, stage.id, stage.title);
    const shuffled = [...game.puzzle.blocks].sort(() => Math.random() - 0.5);
    setGameSubMode("puzzle");
    setAvailableBlocks(shuffled);
    setPlacedBlocks([]);
    setPuzzleSuccess(false);
    setPuzzleErrorMsg(null);

    setSelectedBugLine(null);
    setBugSolved(false);
    setBugWrongFeedback(null);

    setCurrentQuestionIndex(0);
    setCorrectCount(0);
    setSelectedOption(null);
    setAnswerSubmitted(false);
    setQuizFinished(false);
    setQuizSuccess(false);
    setQuizPassed(false);
    setStageRewardClaimed(false);
  };

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case "BrainCircuit":
        return <BrainCircuit size={20} color="#ffffff" />;
      case "Wifi":
        return <Wifi size={20} color="#ffffff" />;
      case "ShieldCheck":
        return <ShieldCheck size={20} color="#ffffff" />;
      case "Layers":
        return <Layers size={20} color="#ffffff" />;
      case "Cloud":
        return <Cloud size={20} color="#ffffff" />;
      case "Cpu":
        return <Cpu size={20} color="#ffffff" />;
      case "Terminal":
        return <Terminal size={20} color="#ffffff" />;
      default:
        return <Code2 size={20} color="#ffffff" />;
    }
  };

  const handleStageClick = (stage: TrackStage) => {
    const currentUnlocked = unlockedStages[selectedTrackId!] || 1;
    if (stage.id > currentUnlocked) {
      return;
    }
    setActiveStage(stage);
    setModalTab("study");
    initStageGames(stage);
  };

  const handleStartChallenge = () => {
    if (lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    setModalTab("quiz");
  };

  const handleTabChange = (tab: "study" | "quiz") => {
    if (tab === "quiz" && lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    setModalTab(tab);
  };

  // Puzzle Handlers
  const handlePlaceBlock = (block: CodeBlock) => {
    if (puzzleSuccess) return;
    setAvailableBlocks((prev) => prev.filter((b) => b.id !== block.id));
    setPlacedBlocks((prev) => [...prev, block]);
    setPuzzleErrorMsg(null);
  };

  const handleRemoveBlock = (block: CodeBlock) => {
    if (puzzleSuccess) return;
    setPlacedBlocks((prev) => prev.filter((b) => b.id !== block.id));
    setAvailableBlocks((prev) => [...prev, block]);
    setPuzzleErrorMsg(null);
  };

  const handleResetPuzzle = () => {
    if (!stageGame) return;
    const shuffled = [...stageGame.puzzle.blocks].sort(() => Math.random() - 0.5);
    setAvailableBlocks(shuffled);
    setPlacedBlocks([]);
    setPuzzleSuccess(false);
    setPuzzleErrorMsg(null);
  };

  const handleExecutePuzzle = () => {
    if (lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    if (!stageGame || placedBlocks.length === 0 || !activeStage || !selectedTrackId) return;

    const isMatch =
      placedBlocks.length === stageGame.puzzle.correctOrder.length &&
      placedBlocks.every((b, idx) => b.id === stageGame.puzzle.correctOrder[idx]);

    if (isMatch) {
      setPuzzleSuccess(true);
      setPuzzleErrorMsg(null);
      tryCompleteStage(true, bugSolved, quizPassed);
    } else {
      setPuzzleSuccess(false);
      const alive = loseLife(0.5);
      setPuzzleErrorMsg(
        "Erro de execução! A ordem dos blocos está incorreta. Você perdeu meio coração (-0.5 vida). Tente reorganizar a lógica!"
      );
      if (!alive) {
        setShowOutOfLivesModal(true);
      }
    }
  };

  // Bug Hunter Handlers
  const handleTapBugLine = (line: BugHunterLine) => {
    if (lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    if (bugSolved || !stageGame || !activeStage || !selectedTrackId) return;
    setSelectedBugLine(line.lineNum);

    if (line.isBug) {
      setBugSolved(true);
      setBugWrongFeedback(null);
      tryCompleteStage(puzzleSuccess, true, quizPassed);
    } else {
      const alive = loseLife(0.5);
      setBugWrongFeedback(
        `A linha ${line.lineNum} está correta! Você perdeu meio coração (-0.5 vida). Inspecione com cuidado a sintaxe das outras linhas!`
      );
      if (!alive) {
        setShowOutOfLivesModal(true);
      }
    }
  };

  // Quiz Handlers
  const handleAnswerSubmit = () => {
    if (lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    if (!selectedOption || !selectedTrackId || !activeStage) return;
    const questions = quizQuestionsData[selectedTrackId]?.[activeStage.id] || [];
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    setAnswerSubmitted(true);
    if (selectedOption === currentQ.correct) {
      setCorrectCount((prev) => prev + 1);
      setQuizSuccess(true);
    } else {
      setQuizSuccess(false);
      const alive = loseLife(0.5);
      if (!alive) {
        setShowOutOfLivesModal(true);
      }
    }
  };

  const handleNextQuestion = () => {
    if (!selectedTrackId || !activeStage) return;
    const questions = quizQuestionsData[selectedTrackId]?.[activeStage.id] || [];

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnswerSubmitted(false);
      setQuizSuccess(false);
    } else {
      setQuizFinished(true);
      const passedAll = questions.length > 0 && correctCount >= questions.length;
      if (passedAll) {
        setQuizPassed(true);
        tryCompleteStage(puzzleSuccess, bugSolved, true);
      }
    }
  };

  const handleRetryQuiz = () => {
    if (lives <= 0) {
      setShowOutOfLivesModal(true);
      return;
    }
    setCurrentQuestionIndex(0);
    setCorrectCount(0);
    setSelectedOption(null);
    setAnswerSubmitted(false);
    setQuizFinished(false);
    setQuizSuccess(false);
  };

  const handleCloseModal = () => {
    setActiveStage(null);
    setModalTab("study");
  };

  const fundamentalTracks = tracksData.filter((t) => t.category === "fundamental");
  const professionalTracks = tracksData.filter((t) => t.category === "professional");

  const renderTrackCard = (track: Track) => {
    const progress = getTrackProgress(track.id);
    const isUnlocked = isTrackUnlocked(track);

    return (
      <View key={track.id} style={styles.trackCardContainer}>
        {/* Card Gradient Header */}
        <LinearGradient
          colors={track.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardHeader}
        >
          <View style={styles.cardHeaderCircle} pointerEvents="none" />
          <View style={styles.cardIconBox}>
            {getTrackIcon(track.iconName)}
          </View>
          {track.category === "professional" && (
            <View style={styles.professionalBadge}>
              <Sparkles size={10} color="#ffd700" />
              <Text style={styles.professionalBadgeText}>ESPECIALIZAÇÃO</Text>
            </View>
          )}
        </LinearGradient>

        {/* Card Body */}
        <View style={styles.cardBody}>
          <View style={styles.cardTitleRow}>
            <View style={styles.cardTitleInfo}>
              <Text style={styles.cardTitle}>{track.name}</Text>
              <Text style={styles.cardLessons}>{track.lessons}</Text>
            </View>
            <View style={styles.cardXpBadge}>
              <Text style={styles.cardXpText}>+ {track.xp}</Text>
            </View>
          </View>

          {/* Target Career Role if Professional */}
          {track.targetRole && (
            <View style={styles.targetRoleBox}>
              <GraduationCap size={13} color="#bbaaff" />
              <Text style={styles.targetRoleText}>
                Carreira: <Text style={styles.targetRoleBold}>{track.targetRole}</Text>
              </Text>
            </View>
          )}

          {/* Prerequisite Info Badge */}
          {track.prerequisiteNames && track.prerequisiteNames.length > 0 && (
            <View
              style={[
                styles.prerequisiteBox,
                isUnlocked ? styles.prerequisiteBoxUnlocked : styles.prerequisiteBoxLocked,
              ]}
            >
              {isUnlocked ? (
                <>
                  <Check size={12} color="#4ade80" />
                  <Text style={styles.prerequisiteTextUnlocked}>
                    Pré-requisitos concluídos
                  </Text>
                </>
              ) : (
                <>
                  <Lock size={12} color="#fca5a5" />
                  <Text style={styles.prerequisiteTextLocked}>
                    Requer: {track.prerequisiteNames.join(" e ")} (100%)
                  </Text>
                </>
              )}
            </View>
          )}

          {/* Progress Bar */}
          <View style={styles.cardProgressContainer}>
            <View style={styles.cardProgressTextRow}>
              <Text style={styles.cardProgressLabel}>Progresso</Text>
              <Text style={styles.cardProgressPercent}>{progress}%</Text>
            </View>
            <View style={styles.cardProgressBarTrack}>
              <View
                style={[
                  styles.cardProgressBarFill,
                  { width: `${progress}%` },
                ]}
              />
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            style={[
              styles.cardActionButton,
              !isUnlocked && styles.cardActionButtonLocked,
            ]}
            disabled={!isUnlocked}
            onPress={() => setSelectedTrackId(track.id)}
            activeOpacity={0.85}
          >
            {isUnlocked ? (
              <>
                <Text style={styles.cardActionButtonText}>
                  {progress > 0 ? "Continuar Trilha" : "Começar Trilha"}
                </Text>
                <ChevronRight size={15} color="#ffffff" />
              </>
            ) : (
              <>
                <Lock size={14} color="#82769c" />
                <Text style={styles.cardActionLockedText}>
                  Complete os Pré-requisitos
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {!selectedTrackId ? (
        // 1. Tracks Overview with Categories
        <View>
          <View style={styles.headerBlock}>
            <Text style={styles.headerTagline}>SEU MAPA DE CARREIRA TECH</Text>
            <Text style={styles.headerTitle}>
              Trilhas & Especializações.
            </Text>
            <Text style={styles.headerSubtitle}>
              Estude os conceitos técnicos antes de cada fase e desbloqueie trilhas profissionalizantes de alto nível.
            </Text>

            {/* Filter Pills */}
            <View style={styles.filterRow}>
              <TouchableOpacity
                style={[styles.filterPill, activeFilter === "all" && styles.filterPillActive]}
                onPress={() => setActiveFilter("all")}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterText, activeFilter === "all" && styles.filterTextActive]}>
                  Todas
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.filterPill, activeFilter === "professional" && styles.filterPillActive]}
                onPress={() => setActiveFilter("professional")}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterText, activeFilter === "professional" && styles.filterTextActive]}>
                  Profissionalizantes
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.filterPill, activeFilter === "fundamental" && styles.filterPillActive]}
                onPress={() => setActiveFilter("fundamental")}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterText, activeFilter === "fundamental" && styles.filterTextActive]}>
                  Fundamentos
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Section: Trilhas Profissionalizantes */}
          {(activeFilter === "all" || activeFilter === "professional") && (
            <View style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <View style={styles.categoryTagPro}>
                  <Text style={styles.categoryTagProText}>ESPECIALIZAÇÕES DE CARREIRA</Text>
                </View>
                <Text style={styles.categorySectionTitle}>Trilhas Profissionalizantes</Text>
                <Text style={styles.categorySectionDesc}>
                  Exigem conclusão prévia de matérias fundamentais para serem liberadas.
                </Text>
              </View>

              <View style={styles.cardsGrid}>
                {professionalTracks.map((track) => renderTrackCard(track))}
              </View>
            </View>
          )}

          {/* Section: Trilhas Fundamentais */}
          {(activeFilter === "all" || activeFilter === "fundamental") && (
            <View style={[styles.categorySection, styles.categorySectionSpaced]}>
              <View style={styles.categoryHeader}>
                <View style={styles.categoryTagBasic}>
                  <Text style={styles.categoryTagBasicText}>BASE ESSENCIAL</Text>
                </View>
                <Text style={styles.categorySectionTitle}>Trilhas Fundamentais</Text>
                <Text style={styles.categorySectionDesc}>
                  Conclua essas matérias para habilitar suas especializações.
                </Text>
              </View>

              <View style={styles.cardsGrid}>
                {fundamentalTracks.map((track) => renderTrackCard(track))}
              </View>
            </View>
          )}
        </View>
      ) : (
        // 2. Interactive Winding Map View
        selectedTrack && (
          <View>
            {/* Map Breadcrumb Header */}
            <View style={styles.mapHeaderRow}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => setSelectedTrackId(null)}
                activeOpacity={0.8}
              >
                <ArrowLeft size={16} color="#ffffff" />
              </TouchableOpacity>

              <View style={styles.mapHeaderTitleBox}>
                <Text style={styles.mapHeaderTagline}>
                  {selectedTrack.category === "professional" ? "TRILHA PROFISSIONALIZANTE" : "TRILHA FUNDAMENTAL"}
                </Text>
                <Text style={styles.mapHeaderTitle}>{selectedTrack.name}</Text>
              </View>
            </View>

            {/* Map Progress Widget */}
            <View style={styles.mapProgressWidget}>
              <View style={styles.mapProgressWidgetTextRow}>
                <Text style={styles.mapProgressWidgetLabel}>Progresso da Trilha</Text>
                <Text style={styles.mapProgressWidgetPercent}>
                  {getTrackProgress(selectedTrack.id)}%
                </Text>
              </View>
              <View style={styles.mapProgressWidgetTrack}>
                <View
                  style={[
                    styles.mapProgressWidgetFill,
                    { width: `${getTrackProgress(selectedTrack.id)}%` },
                  ]}
                />
              </View>
            </View>

            {/* Study Callout Banner on Top of Map */}
            <View style={styles.studyBanner}>
              <BookOpen size={16} color="#ffd700" />
              <Text style={styles.studyBannerText}>
                Clique em qualquer fase desbloqueada para abrir o <Text style={styles.studyBannerHighlight}>Guia de Estudos</Text> antes do desafio!
              </Text>
            </View>

            {/* Winding Trail Board */}
            <View style={styles.trailBoard}>
              <View style={styles.trailCenterLine} />

              {(trackStagesData[selectedTrackId] || []).map((stage, idx) => {
                const currentUnlocked = unlockedStages[selectedTrackId] || 1;
                const isCompleted = stage.id < currentUnlocked;
                const isCurrent = stage.id === currentUnlocked;
                const isLocked = stage.id > currentUnlocked;

                const offset = Math.min(screenWidth * 0.12, 42);
                let horizontalOffset = 0;
                if (idx % 4 === 1) horizontalOffset = -offset;
                if (idx % 4 === 3) horizontalOffset = offset;

                return (
                  <View
                    key={stage.id}
                    style={[
                      styles.trailNodeWrapper,
                      { transform: [{ translateX: horizontalOffset }] },
                    ]}
                  >
                    <TouchableOpacity
                      style={[
                        styles.trailNodeButton,
                        isCompleted && styles.trailNodeCompleted,
                        isCurrent && styles.trailNodeCurrent,
                        isLocked && styles.trailNodeLocked,
                      ]}
                      onPress={() => handleStageClick(stage)}
                      activeOpacity={0.85}
                    >
                      {isCompleted && <Check size={24} color="#ffffff" strokeWidth={3} />}
                      {isCurrent && (
                        stage.type === "boss" ? (
                          <Crown size={24} color="#ffffff" />
                        ) : (
                          <Gamepad2 size={24} color="#ffffff" />
                        )
                      )}
                      {isLocked && <Lock size={18} color="#6d5e94" />}

                      {/* Level Number Badge */}
                      <View style={styles.nodeBadge}>
                        <Text style={styles.nodeBadgeText}>{stage.id}</Text>
                      </View>
                    </TouchableOpacity>

                    {/* Stage Title */}
                    <View style={styles.nodeLabelBox}>
                      <Text style={styles.nodeLabelTitle} numberOfLines={1}>{stage.title}</Text>
                      <Text style={styles.nodeLabelType}>{stage.type.toUpperCase()}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )
      )}

      {/* 3. Stage Detail & Study Guide / Quiz Modal */}
      <Modal
        visible={!!activeStage}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Modal Header Top Bar with Lives & Stage Info */}
            <View style={styles.modalTopBar}>
              <View style={styles.modalTopStageTag}>
                <Text style={styles.modalTopStageTagText}>
                  FASE {activeStage?.id || 1} · {selectedTrack?.short || "Trilha"}
                </Text>
              </View>

              <View style={styles.modalTopRightGroup}>
                {/* Lives Hearts Pill */}
                <View style={styles.modalLivesPill}>
                  <HeartDisplay lives={lives} size={13} showText />
                </View>

                {/* Close Button */}
                <TouchableOpacity
                  style={styles.modalCloseButton}
                  onPress={handleCloseModal}
                  activeOpacity={0.7}
                >
                  <X size={16} color="#aaa0c2" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Modal Navigation Tabs (Guia de Estudo vs Jogar Desafio) */}
            {activeStage && (
              <View style={styles.modalTabsRow}>
                <TouchableOpacity
                  style={[styles.modalTabButton, modalTab === "study" && styles.modalTabButtonActive]}
                  onPress={() => handleTabChange("study")}
                  activeOpacity={0.7}
                >
                  <BookOpen size={13} color={modalTab === "study" ? "#ffffff" : "#a69abf"} />
                  <Text style={[styles.modalTabText, modalTab === "study" && styles.modalTabTextActive]}>
                    Guia de Estudo
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalTabButton, modalTab === "quiz" && styles.modalTabButtonActive]}
                  onPress={() => handleTabChange("quiz")}
                  activeOpacity={0.7}
                >
                  <Gamepad2 size={13} color={modalTab === "quiz" ? "#ffffff" : "#a69abf"} />
                  <Text style={[styles.modalTabText, modalTab === "quiz" && styles.modalTabTextActive]}>
                    Jogar Fase (+{activeStage.xp} XP)
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              {activeStage && (
                modalTab === "study" ? (
                  // --- TAB: GUIA DE ESTUDO SIMPLIFICADO & TÉCNICO ---
                  <View style={styles.studyTabContent}>
                    {/* Header Badges */}
                    <View style={styles.modalBadgesRow}>
                      <View style={styles.stageTypePill}>
                        <Text style={styles.stageTypePillText}>
                          FASE {activeStage.id} · {activeStage.type.toUpperCase()}
                        </Text>
                      </View>
                      <View style={styles.stageXpPill}>
                        <Sparkles size={11} color="#ffd700" />
                        <Text style={styles.stageXpPillText}>+{activeStage.xp} XP</Text>
                      </View>
                    </View>

                    <Text style={styles.modalTitle}>{activeStage.title}</Text>
                    
                    {/* Simplified Executive Summary */}
                    {activeStage.study && (
                      <View style={styles.cleanSummaryBox}>
                        <Text style={styles.cleanSummaryText}>
                          {activeStage.study.summary}
                        </Text>
                      </View>
                    )}

                    {/* Key Technical Concepts in Clean Cards */}
                    {activeStage.study && (
                      <View style={styles.cleanConceptsSection}>
                        <View style={styles.sectionHeaderRow}>
                          <Text style={styles.sectionHeaderTitle}>CONCEITOS FUNDAMENTAIS</Text>
                          <Text style={styles.sectionHeaderCount}>
                            {activeStage.study.keyPoints.length} pontos
                          </Text>
                        </View>

                        {activeStage.study.keyPoints.map((point, index) => {
                          const parsed = (() => {
                            if (typeof point === "object" && point.term) {
                              return { term: point.term, desc: point.desc };
                            }
                            const str = String(point);
                            const colonIdx = str.indexOf(":");
                            if (colonIdx !== -1) {
                              return {
                                term: str.substring(0, colonIdx).trim(),
                                desc: str.substring(colonIdx + 1).trim(),
                              };
                            }
                            return { term: `Item ${index + 1}`, desc: str };
                          })();

                          return (
                            <View key={index} style={styles.cleanConceptCard}>
                              <View style={styles.cleanConceptPill}>
                                <Text style={styles.cleanConceptPillText}>
                                  {parsed.term}
                                </Text>
                              </View>
                              <Text style={styles.cleanConceptDesc}>
                                {parsed.desc}
                              </Text>
                            </View>
                          );
                        })}
                      </View>
                    )}

                    {/* Code Snippet / Commands Card */}
                    {activeStage.study?.codeSnippet && (
                      <View style={styles.cleanCodeBox}>
                        <View style={styles.cleanCodeHeader}>
                          <Terminal size={12} color="#a78bfa" />
                          <Text style={styles.cleanCodeHeaderText}>CÓDIGO / COMANDO PRÁTICO</Text>
                        </View>
                        <Text style={styles.cleanCodeText}>
                          {activeStage.study.codeSnippet}
                        </Text>
                      </View>
                    )}

                    {/* Visual 7-Layer OSI Stack */}
                    {activeStage.study?.osiLayers && activeStage.study.osiLayers.length > 0 && (
                      <View style={styles.osiStackContainer}>
                        <View style={styles.sectionHeaderRow}>
                          <Text style={styles.sectionHeaderTitle}>MAPA VISUAL DAS 7 CAMADAS OSI</Text>
                          <Text style={styles.sectionHeaderCount}>Topo para Físico</Text>
                        </View>
                        <View style={styles.osiStackList}>
                          {activeStage.study.osiLayers.map((layer) => (
                            <View
                              key={layer.num}
                              style={[
                                styles.osiLayerCard,
                                { borderLeftColor: layer.color || "#8b5cf6" },
                              ]}
                            >
                              <View style={styles.osiLayerHeaderRow}>
                                <View
                                  style={[
                                    styles.osiLayerNumPill,
                                    { backgroundColor: layer.color || "#8b5cf6" },
                                  ]}
                                >
                                  <Text style={styles.osiLayerNumText}>C{layer.num}</Text>
                                </View>
                                <Text style={styles.osiLayerNameText}>{layer.name}</Text>
                                <View style={styles.osiLayerProtocolsPill}>
                                  <Text style={styles.osiLayerProtocolsText}>
                                    {layer.protocols}
                                  </Text>
                                </View>
                              </View>
                              <Text style={styles.osiLayerDescText}>{layer.desc}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    )}

                    {/* Mascot Tip Box */}
                    {activeStage.study?.mascotTip && (
                      <View style={styles.cleanTipCard}>
                        <Lightbulb size={16} color="#ffd700" style={styles.tipIcon} />
                        <View style={styles.tipTextBox}>
                          <Text style={styles.cleanTipTitle}>Dica Prática</Text>
                          <Text style={styles.cleanTipDesc}>
                            {activeStage.study.mascotTip}
                          </Text>
                        </View>
                      </View>
                    )}

                    {/* Action Button to start Quiz directly after studying (Critério 4: Componentização) */}
                    <ButtonCustom
                      title="Entendi! Fazer Desafio"
                      onPress={handleStartChallenge}
                      icon={<Play size={14} color="#ffffff" fill="#ffffff" />}
                      style={styles.cleanStudyReadyCustom}
                    />
                  </View>
                ) : (
                  // --- TAB: JOGOS & DESAFIOS PRÁTICOS ---
                  <View style={styles.gamesTabContainer}>
                    {/* Stage Completion Progress Bar (All 3 activities required) */}
                    <View
                      style={[
                        styles.stageProgressBanner,
                        allActivitiesCompleted && styles.stageProgressBannerDone,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stageProgressText,
                          allActivitiesCompleted && styles.stageProgressTextDone,
                        ]}
                      >
                        {allActivitiesCompleted
                          ? "Todas as 3 atividades concluídas! Fase liberada."
                          : `Progresso da fase: ${completedActivitiesCount}/3 atividades concluídas`}
                      </Text>
                    </View>

                    {/* Game Mode Switcher */}
                    <View style={styles.gameModeSelector}>
                      <TouchableOpacity
                        style={[
                          styles.gameModeBtn,
                          gameSubMode === "puzzle" && styles.gameModeBtnActive,
                        ]}
                        onPress={() => setGameSubMode("puzzle")}
                        activeOpacity={0.7}
                      >
                        <View style={styles.gameModeBtnInner}>
                          {puzzleSuccess && (
                            <Check size={11} color="#4ade80" strokeWidth={3} />
                          )}
                          <Text
                            style={[
                              styles.gameModeBtnText,
                              gameSubMode === "puzzle" && styles.gameModeBtnTextActive,
                            ]}
                          >
                            Montar Código
                          </Text>
                        </View>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.gameModeBtn,
                          gameSubMode === "bug" && styles.gameModeBtnActive,
                        ]}
                        onPress={() => setGameSubMode("bug")}
                        activeOpacity={0.7}
                      >
                        <View style={styles.gameModeBtnInner}>
                          {bugSolved && (
                            <Check size={11} color="#4ade80" strokeWidth={3} />
                          )}
                          <Text
                            style={[
                              styles.gameModeBtnText,
                              gameSubMode === "bug" && styles.gameModeBtnTextActive,
                            ]}
                          >
                            Caça ao Bug
                          </Text>
                        </View>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.gameModeBtn,
                          gameSubMode === "quiz" && styles.gameModeBtnActive,
                        ]}
                        onPress={() => setGameSubMode("quiz")}
                        activeOpacity={0.7}
                      >
                        <View style={styles.gameModeBtnInner}>
                          {quizPassed && (
                            <Check size={11} color="#4ade80" strokeWidth={3} />
                          )}
                          <Text
                            style={[
                              styles.gameModeBtnText,
                              gameSubMode === "quiz" && styles.gameModeBtnTextActive,
                            ]}
                          >
                            Quiz Tático
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>

                    {/* ==================== 1. MINI-GAME: MONTAR CÓDIGO (PUZZLE) ==================== */}
                    {gameSubMode === "puzzle" && stageGame && (
                      <View style={styles.gameContentBox}>
                        <View style={styles.gamePromptCard}>
                          <View style={styles.gamePromptHeader}>
                            <Terminal size={14} color="#a78bfa" />
                            <Text style={styles.gamePromptTitle}>{stageGame.puzzle.title}</Text>
                          </View>
                          <Text style={styles.gamePromptDesc}>
                            {stageGame.puzzle.objective}
                          </Text>
                        </View>

                        {/* Placed Blocks Slot Area */}
                        <View style={styles.assemblyArea}>
                          <View style={styles.assemblyHeaderRow}>
                            <Text style={styles.assemblyHeaderText}>
                              SEQUÊNCIA DE EXECUÇÃO ({placedBlocks.length}/{stageGame.puzzle.blocks.length})
                            </Text>
                            {placedBlocks.length > 0 && !puzzleSuccess && (
                              <TouchableOpacity onPress={handleResetPuzzle}>
                                <Text style={styles.assemblyResetText}>Limpar</Text>
                              </TouchableOpacity>
                            )}
                          </View>

                          {placedBlocks.length === 0 ? (
                            <View style={styles.emptyAssemblyBox}>
                              <Text style={styles.emptyAssemblyText}>
                                Toque nos blocos abaixo para posicioná-los aqui na ordem correta de execução.
                              </Text>
                            </View>
                          ) : (
                            <View style={styles.placedBlocksList}>
                              {placedBlocks.map((block, idx) => (
                                <TouchableOpacity
                                  key={block.id}
                                  style={[
                                    styles.placedBlockItem,
                                    puzzleSuccess && styles.placedBlockItemSuccess,
                                  ]}
                                  onPress={() => handleRemoveBlock(block)}
                                  activeOpacity={0.7}
                                  disabled={puzzleSuccess}
                                >
                                  <View style={styles.blockIndexBadge}>
                                    <Text style={styles.blockIndexText}>{idx + 1}</Text>
                                  </View>
                                  <Text style={styles.placedBlockCodeText}>{block.text}</Text>
                                  {!puzzleSuccess && <X size={12} color="#a69aba" />}
                                </TouchableOpacity>
                              ))}
                            </View>
                          )}
                        </View>

                        {/* Available Blocks Bank */}
                        {!puzzleSuccess && (
                          <View style={styles.blocksBankArea}>
                            <Text style={styles.blocksBankHeaderText}>BLOCOS DISPONÍVEIS:</Text>
                            {availableBlocks.length === 0 ? (
                              <Text style={styles.allPlacedText}>
                                Todos os blocos foram posicionados! Clique em Executar para testar.
                              </Text>
                            ) : (
                              <View style={styles.availableBlocksList}>
                                {availableBlocks.map((block) => (
                                  <TouchableOpacity
                                    key={block.id}
                                    style={styles.availableBlockButton}
                                    onPress={() => handlePlaceBlock(block)}
                                    activeOpacity={0.7}
                                  >
                                    <Text style={styles.availableBlockCodeText}>
                                      {block.text}
                                    </Text>
                                  </TouchableOpacity>
                                ))}
                              </View>
                            )}
                          </View>
                        )}

                        {/* Error Feedback */}
                        {puzzleErrorMsg && !puzzleSuccess && (
                          <View style={styles.gameErrorBanner}>
                            <AlertTriangle size={16} color="#ef4444" />
                            <Text style={styles.gameErrorText}>{puzzleErrorMsg}</Text>
                          </View>
                        )}

                        {/* Success Terminal Execution Output */}
                        {puzzleSuccess && (
                          <View style={styles.terminalSuccessBox}>
                            <View style={styles.terminalHeader}>
                              <View style={styles.terminalDotsRow}>
                                <View style={[styles.terminalDot, styles.terminalDotRed]} />
                                <View style={[styles.terminalDot, styles.terminalDotYellow]} />
                                <View style={[styles.terminalDot, styles.terminalDotGreen]} />
                              </View>
                              <Text style={styles.terminalHeaderTitle}>node index.js (Sucesso!)</Text>
                            </View>
                            <Text style={styles.terminalOutputText}>{stageGame.puzzle.outputPreview}</Text>
                            <View style={styles.terminalExplanationRow}>
                              <CheckCircle size={14} color="#4ade80" />
                              <Text style={styles.terminalExplanationText}>
                                {stageGame.puzzle.explanation}
                              </Text>
                            </View>

                            {allActivitiesCompleted ? (
                              <View style={styles.gameRewardBadge}>
                                <Zap size={14} color="#facc15" fill="#facc15" />
                                <Text style={styles.gameRewardText}>
                                  Fase concluída! +{activeStage.xp} XP Conquistados!
                                </Text>
                              </View>
                            ) : (
                              <View style={styles.pendingActivityBanner}>
                                <Text style={styles.pendingActivityText}>
                                  Atividade concluída ({completedActivitiesCount}/3). Conclua as demais atividades para finalizar esta fase.
                                </Text>
                              </View>
                            )}
                          </View>
                        )}

                        {/* Action Buttons */}
                        <View style={styles.gameActionButtonsRow}>
                          <TouchableOpacity
                            style={styles.gameReviewButton}
                            onPress={() => handleTabChange("study")}
                            activeOpacity={0.7}
                          >
                            <BookOpen size={13} color="#a69abf" />
                            <Text style={styles.gameReviewText}>Rever Teoria</Text>
                          </TouchableOpacity>

                          {!puzzleSuccess ? (
                            <TouchableOpacity
                              style={[
                                styles.gameExecuteButton,
                                placedBlocks.length === 0 && styles.gameExecuteButtonDisabled,
                              ]}
                              disabled={placedBlocks.length === 0}
                              onPress={handleExecutePuzzle}
                              activeOpacity={0.8}
                            >
                              <Play size={13} color="#ffffff" fill="#ffffff" />
                              <Text style={styles.gameExecuteText}>Executar Código</Text>
                            </TouchableOpacity>
                          ) : (() => {
                              const nextPending = getNextPendingActivity();
                              return nextPending ? (
                                <TouchableOpacity
                                  style={styles.gameExecuteButton}
                                  onPress={() => setGameSubMode(nextPending.mode)}
                                  activeOpacity={0.8}
                                >
                                  <Text style={styles.gameExecuteText}>
                                    {nextPending.label}
                                  </Text>
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  style={styles.gameFinishButton}
                                  onPress={handleCloseModal}
                                  activeOpacity={0.8}
                                >
                                  <Text style={styles.gameFinishText}>
                                    Finalizar Fase
                                  </Text>
                                </TouchableOpacity>
                              );
                            })()}
                        </View>
                      </View>
                    )}

                    {/* ==================== 2. MINI-GAME: CAÇA AO BUG ==================== */}
                    {gameSubMode === "bug" && stageGame && (
                      <View style={styles.gameContentBox}>
                        <View style={styles.gamePromptCard}>
                          <View style={styles.gamePromptHeader}>
                            <Bug size={14} color="#f87171" />
                            <Text style={styles.gamePromptTitle}>{stageGame.bugHunter.title}</Text>
                          </View>
                          <Text style={styles.gamePromptDesc}>
                            {stageGame.bugHunter.objective}
                          </Text>
                        </View>

                        {/* IDE Code Inspection Window */}
                        <View style={styles.ideWindow}>
                          <View style={styles.ideHeader}>
                            <View style={styles.terminalDotsRow}>
                              <View style={[styles.terminalDot, styles.terminalDotRed]} />
                              <View style={[styles.terminalDot, styles.terminalDotYellow]} />
                              <View style={[styles.terminalDot, styles.terminalDotGreen]} />
                            </View>
                            <Text style={styles.ideHeaderTitle}>
                              editor.{stageGame.bugHunter.language === "python" ? "py" : "js"}
                            </Text>
                            <View style={styles.ideLanguageTag}>
                              <Text style={styles.ideLanguageText}>
                                {stageGame.bugHunter.language.toUpperCase()}
                              </Text>
                            </View>
                          </View>

                          {/* Code Lines as Interactive Tappable Rows */}
                          <View style={styles.ideLinesContainer}>
                            {stageGame.bugHunter.lines.map((line) => {
                              const isSelected = selectedBugLine === line.lineNum;
                              const isThisBug = line.isBug;
                              const isSolvedBug = isSelected && isThisBug;
                              const isWrongGuess = isSelected && !isThisBug;

                              return (
                                <TouchableOpacity
                                  key={line.lineNum}
                                  style={[
                                    styles.ideLineRow,
                                    isSolvedBug && styles.ideLineRowBugFound,
                                    isWrongGuess && styles.ideLineRowWrongGuess,
                                  ]}
                                  onPress={() => handleTapBugLine(line)}
                                  activeOpacity={0.7}
                                  disabled={bugSolved}
                                >
                                  <Text
                                    style={[
                                      styles.ideLineNumber,
                                      isSolvedBug && styles.ideLineNumberBug,
                                    ]}
                                  >
                                    {line.lineNum}
                                  </Text>
                                  <Text
                                    style={[
                                      styles.ideLineCode,
                                      isSolvedBug && styles.ideLineCodeBugFound,
                                      isWrongGuess && styles.ideLineCodeWrong,
                                    ]}
                                  >
                                    {line.code}
                                  </Text>
                                  {isSolvedBug && <Bug size={14} color="#22c55e" />}
                                  {isWrongGuess && <X size={14} color="#f87171" />}
                                </TouchableOpacity>
                              );
                            })}
                          </View>
                        </View>

                        {/* Wrong Guess Banner */}
                        {bugWrongFeedback && !bugSolved && (
                          <View style={styles.gameErrorBanner}>
                            <AlertTriangle size={16} color="#ef4444" />
                            <Text style={styles.gameErrorText}>{bugWrongFeedback}</Text>
                          </View>
                        )}

                        {/* Bug Squashed Success Card */}
                        {bugSolved && (
                          <View style={styles.terminalSuccessBox}>
                            <View style={styles.bugSuccessHeader}>
                              <CheckCircle size={18} color="#4ade80" />
                              <Text style={styles.bugSuccessTitle}>Bug Eliminado com Sucesso!</Text>
                            </View>
                            <Text style={styles.bugSuccessDesc}>
                              {stageGame.bugHunter.bugExplanation}
                            </Text>

                            <View style={styles.bugFixBox}>
                              <Text style={styles.bugFixLabel}>LINHA CORRIGIDA:</Text>
                              <Text style={styles.bugFixCode}>{stageGame.bugHunter.fixPreview}</Text>
                            </View>

                            {allActivitiesCompleted ? (
                              <View style={styles.gameRewardBadge}>
                                <Zap size={14} color="#facc15" fill="#facc15" />
                                <Text style={styles.gameRewardText}>
                                  Fase concluída! +{activeStage.xp} XP Conquistados!
                                </Text>
                              </View>
                            ) : (
                              <View style={styles.pendingActivityBanner}>
                                <Text style={styles.pendingActivityText}>
                                  Atividade concluída ({completedActivitiesCount}/3). Conclua as demais atividades para finalizar esta fase.
                                </Text>
                              </View>
                            )}
                          </View>
                        )}

                        {/* Action Buttons */}
                        <View style={styles.gameActionButtonsRow}>
                          <TouchableOpacity
                            style={styles.gameReviewButton}
                            onPress={() => handleTabChange("study")}
                            activeOpacity={0.7}
                          >
                            <BookOpen size={13} color="#a69abf" />
                            <Text style={styles.gameReviewText}>Rever Teoria</Text>
                          </TouchableOpacity>

                          {bugSolved ? (
                            (() => {
                              const nextPending = getNextPendingActivity();
                              return nextPending ? (
                                <TouchableOpacity
                                  style={styles.gameExecuteButton}
                                  onPress={() => setGameSubMode(nextPending.mode)}
                                  activeOpacity={0.8}
                                >
                                  <Text style={styles.gameExecuteText}>
                                    {nextPending.label}
                                  </Text>
                                </TouchableOpacity>
                              ) : (
                                <TouchableOpacity
                                  style={styles.gameFinishButton}
                                  onPress={handleCloseModal}
                                  activeOpacity={0.8}
                                >
                                  <Text style={styles.gameFinishText}>
                                    Finalizar Fase
                                  </Text>
                                </TouchableOpacity>
                              );
                            })()
                          ) : (
                            <View style={styles.ideHintBox}>
                              <Text style={styles.ideHintText}>
                                Toque na linha com erro para eliminar o bug!
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                    )}

                    {/* ==================== 3. MINI-GAME: QUIZ TÁTICO ==================== */}
                    {gameSubMode === "quiz" && (
                      <View>
                        {quizFinished ? (
                          // Results View
                          (() => {
                            const totalQuestions =
                              (quizQuestionsData[selectedTrackId!]?.[activeStage.id] || [])
                                .length;
                            const nextPending = getNextPendingActivity();

                            if (!quizPassed) {
                              return (
                                <View style={styles.resultsContainer}>
                                  <View style={styles.resultsIconBoxWarning}>
                                    <AlertTriangle size={28} color="#f87171" />
                                  </View>
                                  <Text style={styles.resultsTitle}>Quiz Incompleto</Text>
                                  <Text style={styles.resultsSubtitle}>
                                    Você acertou {correctCount} de {totalQuestions} questões. Acerte todas as questões do quiz para concluir esta atividade.
                                  </Text>

                                  <TouchableOpacity
                                    style={styles.resultsRetryButton}
                                    onPress={handleRetryQuiz}
                                    activeOpacity={0.85}
                                  >
                                    <Text style={styles.resultsContinueText}>
                                      Tentar Quiz Novamente
                                    </Text>
                                  </TouchableOpacity>
                                </View>
                              );
                            }

                            return (
                              <View style={styles.resultsContainer}>
                                <View style={styles.resultsIconBox}>
                                  <Sparkles size={28} color="#4ade80" />
                                </View>
                                <Text style={styles.resultsTitle}>
                                  {allActivitiesCompleted
                                    ? "Fase Concluída!"
                                    : "Quiz Concluído!"}
                                </Text>
                                <Text style={styles.resultsSubtitle}>
                                  {allActivitiesCompleted
                                    ? "Parabéns! Você concluiu todas as 3 atividades desta fase e desbloqueou a próxima etapa."
                                    : `Você concluiu o Quiz Tático (${completedActivitiesCount}/3). Conclua as atividades restantes para liberar a próxima fase.`}
                                </Text>

                                {allActivitiesCompleted && (
                                  <View style={styles.resultsXpBadge}>
                                    <Zap size={15} color="#ffd700" fill="#ffd700" />
                                    <Text style={styles.resultsXpText}>
                                      + {activeStage.xp} XP
                                    </Text>
                                  </View>
                                )}

                                {nextPending ? (
                                  <TouchableOpacity
                                    style={styles.resultsNextActivityButton}
                                    onPress={() => setGameSubMode(nextPending.mode)}
                                    activeOpacity={0.85}
                                  >
                                    <Text style={styles.resultsContinueText}>
                                      {nextPending.label}
                                    </Text>
                                  </TouchableOpacity>
                                ) : (
                                  <TouchableOpacity
                                    style={styles.resultsContinueButton}
                                    onPress={handleCloseModal}
                                    activeOpacity={0.85}
                                  >
                                    <Text style={styles.resultsContinueText}>
                                      Finalizar Fase e Voltar ao Mapa
                                    </Text>
                                  </TouchableOpacity>
                                )}
                              </View>
                            );
                          })()
                        ) : (
                          // Question Active View
                          (() => {
                            const questions =
                              quizQuestionsData[selectedTrackId!]?.[activeStage.id] || [];
                            const currentQ = questions[currentQuestionIndex];
                            if (!currentQ) {
                              return (
                                <View style={styles.resultsContainer}>
                                  <View style={styles.resultsIconBox}>
                                    <Sparkles size={28} color="#4ade80" />
                                  </View>
                                  <Text style={styles.resultsTitle}>Desafio Prático</Text>
                                  <Text style={styles.resultsSubtitle}>
                                    Conteúdo estudado com sucesso! Complete a etapa para avançar no mapa.
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.resultsContinueButton}
                                    onPress={() => {
                                      setQuizPassed(true);
                                      setQuizFinished(true);
                                      tryCompleteStage(puzzleSuccess, bugSolved, true);
                                    }}
                                    activeOpacity={0.85}
                                  >
                                    <Text style={styles.resultsContinueText}>
                                      Concluir Quiz
                                    </Text>
                                  </TouchableOpacity>
                                </View>
                              );
                            }

                            return (
                              <View>
                                {/* Progress Header */}
                                <View style={styles.quizProgressRow}>
                                  <Text style={styles.quizProgressText}>
                                    PERGUNTA {currentQuestionIndex + 1} DE {questions.length}
                                  </Text>
                                  <Text style={styles.quizScoreText}>
                                    Acertos: {correctCount}
                                  </Text>
                                </View>

                                <View style={styles.quizProgressBarTrack}>
                                  <View
                                    style={[
                                      styles.quizProgressBarFill,
                                      {
                                        width: `${
                                          ((currentQuestionIndex + 1) / questions.length) * 100
                                        }%`,
                                      },
                                    ]}
                                  />
                                </View>

                                <Text style={styles.questionText}>{currentQ.question}</Text>

                                {/* Options */}
                                <View style={styles.optionsList}>
                                  {currentQ.options.map((opt) => {
                                    const isSelected = selectedOption === opt;
                                    let optionStyle = styles.optionButton;
                                    let optionTextStyle = styles.optionText;

                                    if (answerSubmitted) {
                                      if (opt === currentQ.correct) {
                                        optionStyle = styles.optionButtonCorrect;
                                        optionTextStyle = styles.optionTextCorrect;
                                      } else if (isSelected && opt !== currentQ.correct) {
                                        optionStyle = styles.optionButtonWrong;
                                        optionTextStyle = styles.optionTextWrong;
                                      } else {
                                        optionStyle = styles.optionButtonDisabled;
                                      }
                                    } else if (isSelected) {
                                      optionStyle = styles.optionButtonSelected;
                                      optionTextStyle = styles.optionTextSelected;
                                    }

                                    return (
                                      <TouchableOpacity
                                        key={opt}
                                        style={optionStyle}
                                        disabled={answerSubmitted}
                                        onPress={() => setSelectedOption(opt)}
                                        activeOpacity={0.8}
                                      >
                                        <Text style={optionTextStyle}>{opt}</Text>
                                      </TouchableOpacity>
                                    );
                                  })}
                                </View>

                                {/* Feedback & Detailed Technical Explanation */}
                                {answerSubmitted && (
                                  <View
                                    style={[
                                      styles.explanationBox,
                                      quizSuccess
                                        ? styles.explanationBoxSuccess
                                        : styles.explanationBoxWrong,
                                    ]}
                                  >
                                    <View style={styles.explanationHeaderRow}>
                                      {quizSuccess ? (
                                        <Check size={16} color="#4ade80" strokeWidth={3} />
                                      ) : (
                                        <X size={16} color="#f87171" strokeWidth={3} />
                                      )}
                                      <Text
                                        style={[
                                          styles.explanationStatusTitle,
                                          quizSuccess
                                            ? styles.explanationStatusSuccess
                                            : styles.explanationStatusWrong,
                                        ]}
                                      >
                                        {quizSuccess
                                          ? "Resposta Correta!"
                                          : `Incorreto (-0.5 Vida)! Resposta: ${currentQ.correct}`}
                                      </Text>
                                    </View>

                                    {currentQ.explanation ? (
                                      <View style={styles.explanationInnerBox}>
                                        <View style={styles.explanationReasonHeader}>
                                          <Lightbulb size={12} color="#ffd700" />
                                          <Text style={styles.explanationReasonTitle}>
                                            POR QUE ESTA É A RESPOSTA?
                                          </Text>
                                        </View>
                                        <Text style={styles.explanationReasonText}>
                                          {currentQ.explanation}
                                        </Text>
                                      </View>
                                    ) : null}
                                  </View>
                                )}

                                {/* Bottom Action */}
                                <View style={styles.quizFooter}>
                                  <TouchableOpacity
                                    style={styles.quizGiveUpButton}
                                    onPress={() => handleTabChange("study")}
                                  >
                                    <Text style={styles.quizGiveUpText}>Revisar Estudo</Text>
                                  </TouchableOpacity>

                                  {!answerSubmitted ? (
                                    <TouchableOpacity
                                      style={[
                                        styles.quizSubmitButton,
                                        !selectedOption && styles.quizSubmitButtonDisabled,
                                      ]}
                                      disabled={!selectedOption}
                                      onPress={handleAnswerSubmit}
                                    >
                                      <Text style={styles.quizSubmitText}>
                                        Enviar Resposta
                                      </Text>
                                    </TouchableOpacity>
                                  ) : (
                                    <TouchableOpacity
                                      style={styles.quizSubmitButton}
                                      onPress={handleNextQuestion}
                                    >
                                      <Text style={styles.quizSubmitText}>
                                        {currentQuestionIndex + 1 === questions.length
                                          ? "Ver Resultado"
                                          : "Próxima Questão"}
                                      </Text>
                                    </TouchableOpacity>
                                  )}
                                </View>
                              </View>
                            );
                          })()
                        )}
                      </View>
                    )}
                  </View>
                )
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
