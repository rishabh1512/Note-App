import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import {
  Controller,
  useController,
  useFormContext,
  useFormState,
} from "react-hook-form";
import { TextInput, StyleSheet, Text, View } from "react-native";

function Textarea({
  name,
  label,
  placeholder,
  rows = 4,
}: {
  name: string;
  label: string;
  placeholder: string;
  rows?: number;
}) {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  const { control } = useFormContext();
  const { isSubmitted } = useFormState({ control, name });
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => {
        const showError = isSubmitted && !!error?.message;
        return (
          <View style={styles.container}>
            <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
            <TextInput
              style={[
                styles.input,
                { color: colors.text, borderColor: colors.borderInput },
              ]}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder={placeholder}
              placeholderTextColor={colors.text}
              multiline={true}
              numberOfLines={rows}
              textAlignVertical="top"
            />
            {showError ? (
              <Text style={[styles.error, { color: colors.error }]}>
                {error.message}
              </Text>
            ) : null}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  input: {
    height: 100,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 4,
  },
  error: {
    color: "#c00",
    fontSize: 12,
    marginBottom: 8,
  },
});
export { Textarea };
