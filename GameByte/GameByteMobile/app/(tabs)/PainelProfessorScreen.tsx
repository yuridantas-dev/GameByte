import React from "react";
import { Redirect } from "expo-router";
import { useApp } from "../../src/hooks/useApp";
import { TelaPainelProfessor } from "../../src/screens/TelaPainelProfessor";

export default function PainelProfessorScreenRoute() {
  const { userRole } = useApp();

  if (userRole !== "teacher") {
    return <Redirect href={"/(tabs)/HomeScreen" as any} />;
  }

  return <TelaPainelProfessor />;
}
