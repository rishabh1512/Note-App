import { Pressable, View, Text } from "react-native";
import { ThemeIcon } from "../../common/icon";
import { StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { useMemo } from "react";
import { getColors } from "@/utils/colors";

function Header() {
  const TITLE = "All Notes";
  const { isDarkMode, toggleTheme } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <View style={[styles.header, { borderBottomColor: colors.border }]}>
      <Text style={[styles.headerText, { color: colors.text }]}>{TITLE}</Text>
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
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
    paddingBottom: 12,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
  },
});

export { Header };
