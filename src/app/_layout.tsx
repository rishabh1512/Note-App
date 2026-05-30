import AppStack from "@/components/stack";
import { ThemeProvider } from "@/context/ThemeContext";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaView style={styles.root}>
      <ThemeProvider>
        <AppStack />
      </ThemeProvider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
