import React from "react";
import { Redirect } from "expo-router";
import { useApp } from "../../src/hooks/useApp";
import { TelaInicio } from "../../src/screens/TelaInicio";

export default function HomeScreenRoute() {
  const { userRole } = useApp();

  if (userRole === "teacher") {
    return <Redirect href={"/(tabs)/PainelProfessorScreen" as any} />;
  }

  return <TelaInicio />;
}
