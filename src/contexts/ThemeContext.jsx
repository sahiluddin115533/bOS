import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('zirodea_theme');
    return saved || 'dark'; // Default to dark mode for that premium feel
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Apply Shopify Polaris dark mode classes
    if (theme === 'dark') {
      document.documentElement.classList.remove('p-theme-light');
      document.documentElement.classList.add('p-theme-dark-experimental', 'p-theme-dark');
    } else {
      document.documentElement.classList.remove('p-theme-dark-experimental', 'p-theme-dark');
      document.documentElement.classList.add('p-theme-light');
    }
    
    localStorage.setItem('zirodea_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}

export default ThemeContext;
