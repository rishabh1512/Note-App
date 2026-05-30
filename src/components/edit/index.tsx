import { View, StyleSheet, Text } from "react-native";
import SubPageHeader from "../common/sub-page-header";
import { EditForm } from "./components/edit-form";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import { useTheme } from "@/context/ThemeContext";

function EditScreen() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SubPageHeader />
      <Text style={[styles.title, { color: colors.text }]}>Edit Note</Text>
      <EditForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
});

export { EditScreen };
