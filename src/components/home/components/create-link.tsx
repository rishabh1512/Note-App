import { Link } from "expo-router";
import { CreateIcon } from "../../common/icon";
import { StyleSheet } from "react-native";
import { getColors } from "@/utils/colors";
import { useTheme } from "@/context/ThemeContext";
import { useMemo } from "react";

function CreateLink() {
  const HREF = "/create";
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Link
      href={HREF}
      style={[styles.createButton, { backgroundColor: colors.surface }]}
    >
      <CreateIcon />
    </Link>
  );
}

const styles = StyleSheet.create({
  createButton: {
    padding: 14,
    backgroundColor: "#000",
    cursor: "pointer",
  },
  createButtonIcon: {
    position: "relative",
    zIndex: 2,
  },
});
export { CreateLink };
