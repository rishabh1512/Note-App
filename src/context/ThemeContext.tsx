import { createContext, useContext } from "react";
import { useState } from "react";
import { useColorScheme } from "react-native";

const ThemeContext = createContext({
  isDarkMode: false,
  toggleTheme: () => {},
});

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const colorScheme = useColorScheme();
  console.log(colorScheme);
  const [isDarkMode, setIsDarkMode] = useState(
    colorScheme === "dark" ? true : false,
  );

  async function toggleTheme() {
    setIsDarkMode(!isDarkMode);
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }
  return context;
}

export { ThemeProvider, useTheme };
