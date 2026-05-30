import { View, StyleSheet, Text } from "react-native";
import SubPageHeader from "../common/sub-page-header";
import { CreateForm } from "./components/create-form";
import { useMemo } from "react";
import { getColors } from "@/utils/colors";
import { useTheme } from "@/context/ThemeContext";

function CreateScreen() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SubPageHeader />
      <Text style={[styles.title, { color: colors.text }]}>Create Note</Text>
      <CreateForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
});

export { CreateScreen };
