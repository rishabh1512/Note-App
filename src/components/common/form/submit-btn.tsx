import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import { useFormContext } from "react-hook-form";
import { Pressable, Text, StyleSheet } from "react-native";

function SubmitBtn({ onPress }: { onPress: () => void }) {
  const {
    formState: { isSubmitting },
  } = useFormContext();
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Pressable disabled={isSubmitting} onPress={onPress}>
      <Text
        style={[
          styles.button,
          { color: colors.text, backgroundColor: colors.surface },
        ]}
      >
        Submit
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    textAlign: "center",
    padding: 12,
    backgroundColor: "#000",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: 12,
  },
});

export { SubmitBtn };
