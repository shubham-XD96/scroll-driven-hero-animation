import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

/**
 * ThemeProvider
 * Wraps the app and exposes { isDark, toggleTheme } to any descendant
 * via the useTheme() hook. Default is dark mode.
 */
export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
