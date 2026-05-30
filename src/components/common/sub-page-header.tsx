import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { BackIcon, ThemeIcon } from "./icon";
import { useTheme } from "@/context/ThemeContext";
import { useMemo } from "react";
import { getColors } from "@/utils/colors";

export default function SubPageHeader() {
  const { toggleTheme } = useTheme();
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <View style={[styles.header, { borderBottomColor: colors.border }]}>
      <View style={styles.backButtonContainer}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: colors.surface }]}
        >
          <BackIcon />
        </Pressable>
        <Text style={[styles.backButtonText, { color: colors.text }]}>
          Back
        </Text>
      </View>
      <Pressable onPress={toggleTheme}>
        <ThemeIcon />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 4,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
    marginBottom: 16,
  },
  backButtonContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backButton: {
    padding: 6,
    backgroundColor: "#e6e6e6",
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
