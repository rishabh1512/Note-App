import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import { Controller, useFormContext, useFormState } from "react-hook-form";
import { TextInput, Text, StyleSheet, View } from "react-native";

function Input({
  name,
  label,
  placeholder,
}: {
  name: string;
  label: string;
  placeholder: string;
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
                showError && [
                  styles.inputError,
                  { borderColor: colors.errorBorder },
                ],
                { color: colors.text, borderColor: colors.borderInput },
              ]}
              value={value ?? ""}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder={placeholder}
              placeholderTextColor={colors.text}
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
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 4,
  },
  inputError: {
    borderColor: "#c00",
  },
  error: {
    color: "#c00",
    fontSize: 12,
    marginBottom: 8,
  },
});

export { Input };
