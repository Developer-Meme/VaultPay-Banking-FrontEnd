import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('vaultpay-theme') || 'default');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-luxury');
    if (theme === 'luxury') {
      root.classList.add('theme-luxury');
    }
    localStorage.setItem('vaultpay-theme', theme);
  }, [theme]);

  const toggle = () => setTheme(t => t === 'default' ? 'luxury' : 'default');

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);