import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { router } from "expo-router";
import { Track, LevelInfo, UserRole, ClassStudent } from "../types";
import { getLevelInfo, initialClassStudents } from "../data/mockData";

export type ScreenTab = "home" | "tracks" | "ranking" | "profile" | "teacher";

export const TAB_ROUTES: Record<ScreenTab, string> = {
  home: "/(tabs)/HomeScreen",
  tracks: "/(tabs)/TrilhasScreen",
  ranking: "/(tabs)/RankingScreen",
  profile: "/(tabs)/PerfilScreen",
  teacher: "/(tabs)/PainelProfessorScreen",
};

export const PATHNAME_TO_TAB: Record<string, ScreenTab> = {
  "/HomeScreen": "home",
  "/TrilhasScreen": "tracks",
  "/RankingScreen": "ranking",
  "/PerfilScreen": "profile",
  "/PainelProfessorScreen": "teacher",
};

export interface AppContextType {
  isLoggedIn: boolean;
  setLoggedIn?: (loggedIn: boolean) => void;
  isAppLoading: boolean;
  loadingMessage: string;
  setAppLoading: (loading: boolean, message?: string) => void;
  login: (role?: UserRole) => void;
  logout: () => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  currentTab: ScreenTab;
  setCurrentTab: (tab: ScreenTab) => void;
  selectedTrackId: string | null;
  setSelectedTrackId: (trackId: string | null) => void;
  totalXp: number;
  addXp: (amount: number) => void;
  levelInfo: LevelInfo;
  selectedAvatarId: number | null;
  setSelectedAvatarId: (id: number) => void;
  lives: number;
  maxLives: number;
  loseLife: (amount?: number) => boolean;
  rechargeLives: () => void;
  rechargeHoursRemaining: string;
  showOutOfLivesModal: boolean;
  setShowOutOfLivesModal: (show: boolean) => void;
  unlockedStages: Record<string, number>;
  unlockNextStage: (trackId: string, currentStageId: number) => void;
  getTrackProgress: (trackId: string) => number;
  isTrackCompleted: (trackId: string) => boolean;
  isTrackUnlocked: (track: Track) => boolean;
  classStudents: ClassStudent[];
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState("Iniciando o GameByte...");
  const [currentTab, setCurrentTab] = useState<ScreenTab>("home");
  const [userRole, setUserRole] = useState<UserRole>("student");
  const [classStudents] = useState<ClassStudent[]>(initialClassStudents);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [totalXp, setTotalXp] = useState(1500);
  const [selectedAvatarId, setSelectedAvatarId] = useState<number | null>(null);
  const [lives, setLives] = useState(3.0);
  const maxLives = 3.0;
  const [showOutOfLivesModal, setShowOutOfLivesModal] = useState(false);
  const [rechargeEndTime, setRechargeEndTime] = useState<number | null>(null);
  const [rechargeHoursRemaining, setRechargeHoursRemaining] = useState("04h 00m 00s");
  const [unlockedStages, setUnlockedStages] = useState<Record<string, number>>({
    network: 1,
    logic: 1,
    web: 1,
    cybersecurity: 1,
    fullstack: 1,
    cloud: 1,
    ai: 1,
  });

  // Temporizador em tempo real de 4 horas quando as vidas zeram
  useEffect(() => {
    if (!rechargeEndTime) return;

    const updateTimer = () => {
      const now = Date.now();
      const diffMs = rechargeEndTime - now;
      const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));

      if (totalSeconds <= 0) {
        setLives(3.0);
        setRechargeEndTime(null);
        setRechargeHoursRemaining("04h 00m 00s");
        setShowOutOfLivesModal(false);
      } else {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        setRechargeHoursRemaining(
          `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`
        );
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [rechargeEndTime]);

  const levelInfo = useMemo(
    () => getLevelInfo(totalXp, selectedAvatarId),
    [totalXp, selectedAvatarId]
  );

  const handleSetCurrentTab = useCallback(
    (tab: ScreenTab) => {
      if (userRole === "teacher" && (tab === "home" || tab === "tracks")) {
        if (isLoggedIn) {
          router.navigate(TAB_ROUTES.teacher as any);
        }
        return;
      }

      if (userRole === "student" && tab === "tracks" && lives <= 0) {
        if (!rechargeEndTime) {
          setRechargeEndTime(Date.now() + 4 * 60 * 60 * 1000);
        }
        setShowOutOfLivesModal(true);
        return;
      }

      if (isLoggedIn) {
        router.navigate(TAB_ROUTES[tab] as any);
      }
    },
    [userRole, isLoggedIn, lives, rechargeEndTime]
  );

  const handleSetShowOutOfLivesModal = useCallback(
    (show: boolean) => {
      if (show && lives <= 0 && !rechargeEndTime) {
        setRechargeEndTime(Date.now() + 4 * 60 * 60 * 1000);
      }
      setShowOutOfLivesModal(show);
    },
    [lives, rechargeEndTime]
  );

  const handleSetUserRole = useCallback((role: UserRole) => {
    setUserRole(role);
    setCurrentTab((prev) => {
      if (role === "teacher") return "teacher";
      if (prev === "teacher") return "home";
      return prev;
    });
  }, []);

  const setAppLoading = useCallback((loading: boolean, message = "Carregando...") => {
    setLoadingMessage(message);
    setIsAppLoading(loading);
  }, []);

  const login = useCallback(
    (role?: UserRole) => {
      const targetRole = role ?? userRole;
      const targetTab: ScreenTab = targetRole === "teacher" ? "teacher" : "home";

      setUserRole(targetRole);
      setIsAppLoading(true);
      setLoadingMessage("Conectando sua conta...");
      setTimeout(() => {
        setCurrentTab(targetTab);
        setIsLoggedIn(true);
        setIsAppLoading(false);
        router.replace(TAB_ROUTES[targetTab] as any);
      }, 1100);
    },
    [userRole]
  );

  const logout = useCallback(() => {
    setIsAppLoading(true);
    setLoadingMessage("Desconectando...");
    setTimeout(() => {
      setIsLoggedIn(false);
      setIsAppLoading(false);
      router.replace("/LoginScreen" as any);
    }, 700);
  }, []);

  const addXp = useCallback((amount: number) => {
    setTotalXp((prev) => prev + amount);
  }, []);

  const loseLife = useCallback((amount = 0.5) => {
    let stillAlive = true;
    setLives((prev) => {
      const next = Math.max(0, Math.round((prev - amount) * 10) / 10);
      if (next <= 0) {
        stillAlive = false;
        setRechargeEndTime((curr) => curr || Date.now() + 4 * 60 * 60 * 1000);
        setShowOutOfLivesModal(true);
      }
      return next;
    });
    return stillAlive;
  }, []);

  const rechargeLives = useCallback(() => {
    setLives(3.0);
    setRechargeEndTime(null);
    setRechargeHoursRemaining("04h 00m 00s");
    setShowOutOfLivesModal(false);
  }, []);

  const unlockNextStage = useCallback((trackId: string, currentStageId: number) => {
    setUnlockedStages((prev) => {
      const current = prev[trackId] || 1;
      if (currentStageId >= current) {
        return { ...prev, [trackId]: currentStageId + 1 };
      }
      return prev;
    });
  }, []);

  const getTrackProgress = useCallback(
    (trackId: string) => {
      const unlocked = unlockedStages[trackId] || 1;
      const completed = unlocked - 1;
      return Math.min(Math.round((completed / 5) * 100), 100);
    },
    [unlockedStages]
  );

  const isTrackCompleted = useCallback(
    (trackId: string) => getTrackProgress(trackId) >= 100,
    [getTrackProgress]
  );

  const isTrackUnlocked = useCallback(
    (track: Track) => {
      if (track.category === "fundamental" || !track.prerequisites || track.prerequisites.length === 0) {
        return true;
      }
      return track.prerequisites.every((prereqId) => isTrackCompleted(prereqId));
    },
    [isTrackCompleted]
  );

  const contextValue = useMemo(
    () => ({
      isLoggedIn,
      setLoggedIn: setIsLoggedIn,
      isAppLoading,
      loadingMessage,
      setAppLoading,
      login,
      logout,
      userRole,
      setUserRole: handleSetUserRole,
      currentTab,
      setCurrentTab: handleSetCurrentTab,
      selectedTrackId,
      setSelectedTrackId,
      totalXp,
      addXp,
      levelInfo,
      selectedAvatarId,
      setSelectedAvatarId,
      lives,
      maxLives,
      loseLife,
      rechargeLives,
      rechargeHoursRemaining,
      showOutOfLivesModal,
      setShowOutOfLivesModal: handleSetShowOutOfLivesModal,
      unlockedStages,
      unlockNextStage,
      getTrackProgress,
      isTrackCompleted,
      isTrackUnlocked,
      classStudents,
    }),
    [
      isLoggedIn,
      isAppLoading,
      loadingMessage,
      setAppLoading,
      login,
      logout,
      userRole,
      handleSetUserRole,
      currentTab,
      handleSetCurrentTab,
      selectedTrackId,
      totalXp,
      addXp,
      levelInfo,
      selectedAvatarId,
      lives,
      loseLife,
      rechargeLives,
      rechargeHoursRemaining,
      showOutOfLivesModal,
      handleSetShowOutOfLivesModal,
      unlockedStages,
      unlockNextStage,
      getTrackProgress,
      isTrackCompleted,
      isTrackUnlocked,
      classStudents,
    ]
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
