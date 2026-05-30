import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";

function AppStack() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: [
          styles.container,
          { backgroundColor: colors.background },
        ],
      }}
    >
      <Stack.Screen name="index" options={{ title: "All Notes" }} />
      <Stack.Screen name="[id]" options={{ title: "Note Detail" }} />
      <Stack.Screen name="create" options={{ title: "Create Note" }} />
      <Stack.Screen name="edit/[id]" options={{ title: "Edit Note" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AppStack;
