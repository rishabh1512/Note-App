import { Controller, useFormContext, useFormState } from "react-hook-form";
import Dropdown from "react-native-input-select";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import { Image } from "expo-image";
function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: { label: string; value: string }[];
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
            <Dropdown
              options={options}
              onValueChange={onChange}
              selectedValue={value}
              isMultiple
              placeholderStyle={{
                color: colors.textMuted,
                fontSize: 14,
              }}
              dropdownStyle={{
                borderWidth: 1,
                borderColor: colors.borderInput,
                borderRadius: 0,
                backgroundColor: colors.background,
                paddingVertical: 8,
                paddingHorizontal: 12,
                marginBottom: 4,
                minHeight: 48,
              }}
              dropdownIcon={
                <Image
                  source={require("react-native-input-select/lib/module/asset/arrow-down.png")}
                  style={{ width: 10, height: 6, tintColor: colors.icon }}
                />
              }
              dropdownIconStyle={{
                top: "50%",
                right: 20,
                transform: [{ translateY: "-50%" }],
              }}
              dropdownContainerStyle={{
                marginBottom: 0,
              }}
              multipleSelectedItemStyle={{
                backgroundColor: colors.primary,
                color: colors.onPrimary,
                borderRadius: 0,
                paddingHorizontal: 10,
                paddingVertical: 5,
              }}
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
  error: {
    color: "#c00",
    fontSize: 12,
    marginBottom: 8,
  },
});

export { Select };
