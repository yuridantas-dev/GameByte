import React from "react";
import { Redirect } from "expo-router";
import { useApp } from "../../src/hooks/useApp";
import { TelaTrilhas } from "../../src/screens/TelaTrilhas";

export default function TrilhasScreenRoute() {
  const { userRole } = useApp();

  if (userRole === "teacher") {
    return <Redirect href={"/(tabs)/PainelProfessorScreen" as any} />;
  }

  return <TelaTrilhas />;
}
