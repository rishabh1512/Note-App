import { useTheme } from "@/context/ThemeContext";
import useGetNote from "@/hooks/useGetNote";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import SubPageHeader from "../common/sub-page-header";
import { useLocalSearchParams } from "expo-router";
import { Note } from "@/services/notes";
import { Content } from "./components/content";

const DetailsScreen = () => {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  const { id } = useLocalSearchParams();
  const note = useGetNote(id as string) as Note | null;

  if (!note || !id) {
    return <Text style={{ color: colors.text }}>Note not found</Text>;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SubPageHeader />
      <Content note={note} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
});

export default DetailsScreen;
