import { createContext, useContext, useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as NativeSplashScreen from "expo-splash-screen";
import CustomSplashScreen from "@/components/SplashScreen";
import { View, StyleSheet } from "react-native";
import { useDataStore } from "@/store/dataStore";

NativeSplashScreen.preventAutoHideAsync();

type AppState = "splash" | "skeleton" | "ready";

const AppStateContext = createContext<{ appState: AppState }>({
  appState: "splash",
});

export function useAppState() {
  return useContext(AppStateContext);
}

export default function RootLayout() {
  const [appState, setAppState] = useState<AppState>("splash");

  useEffect(() => {
    useDataStore.getState().hydrate();
    NativeSplashScreen.hideAsync();
  }, []);

  const handleSplashDone = () => {
    setAppState("ready");
  };

  return (
    <AppStateContext.Provider value={{ appState }}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="login" />
          <Stack.Screen name="income-tax/index" />
          <Stack.Screen name="income-tax/results" />
          <Stack.Screen name="income-tax/detail" />
          <Stack.Screen name="income-tax/form" />
          <Stack.Screen name="employment" />
          <Stack.Screen name="family" />
          <Stack.Screen name="bank-card" />
          <Stack.Screen name="deductions" />
          <Stack.Screen name="about" />
          <Stack.Screen name="feedback" />
          <Stack.Screen name="vue-hub" />
          <Stack.Screen name="vue-web" />
          <Stack.Screen name="article" />
        </Stack>
        {appState === "splash" && (
          <CustomSplashScreen onDone={handleSplashDone} />
        )}
      </View>
    </AppStateContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
