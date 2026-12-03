import React from "react";
import { Redirect } from "expo-router";
import { useApp } from "../src/hooks/useApp";

export default function IndexRoute() {
  const { isLoggedIn, userRole } = useApp();

  if (!isLoggedIn) {
    return <Redirect href={"/LoginScreen" as any} />;
  }

  return (
    <Redirect
      href={
        (userRole === "teacher"
          ? "/(tabs)/PainelProfessorScreen"
          : "/(tabs)/HomeScreen") as any
      }
    />
  );
}
