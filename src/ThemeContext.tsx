import { createContext, useContext } from 'react';
import { lightColors } from './theme';
export const ThemeContext = createContext({ colors: lightColors, dark: false, toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);
