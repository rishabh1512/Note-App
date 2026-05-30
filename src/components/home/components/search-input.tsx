import { Dispatch, SetStateAction, useMemo, useRef } from "react";
import { Pressable, TextInput, View } from "react-native";
import { ClearIcon } from "../../common/icon";
import { StyleSheet } from "react-native";
import { getColors } from "@/utils/colors";
import { useTheme } from "@/context/ThemeContext";

function SearchInput({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: Dispatch<SetStateAction<string>>;
}) {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  const inputRef = useRef<string>(value);

  function handleChangeText(text: string) {
    inputRef.current = text;
    onChangeText(text);
  }
  function handleClearText() {
    inputRef.current = "";
    onChangeText("");
  }
  return (
    <View
      style={[searchInputStyles.container, { borderColor: colors.borderInput }]}
    >
      <TextInput
        ref={inputRef as any}
        placeholder="Search notes"
        placeholderTextColor={colors.text}
        style={[searchInputStyles.input, { color: colors.text }]}
        value={inputRef.current}
        onChangeText={handleChangeText}
      />
      {inputRef.current.length > 0 && (
        <Pressable
          onPress={handleClearText}
          style={searchInputStyles.clearButton}
        >
          <ClearIcon />
        </Pressable>
      )}
    </View>
  );
}

const searchInputStyles = StyleSheet.create({
  container: {
    position: "relative",
    flex: 1,
  },
  input: {
    borderWidth: 1,
    padding: 12,
    borderColor: "#e6e6e6",
  },
  clearButton: {
    position: "absolute",
    right: 10,
    top: "50%",
    transform: [{ translateY: "-50%" }],
    zIndex: 1,
    backgroundColor: "#e6e6e6",
    padding: 7,
  },
});

export { SearchInput };
