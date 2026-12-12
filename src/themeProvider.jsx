import React, { createContext, useEffect, useReducer } from "react";

export const ThemeContext = createContext();

// Light is the default look; dark is opt-in from the toggle.
// New key: the old "portfolio-theme" value would keep visitors on the old dark UI.
export const THEME_KEY = "portfolio-theme-v2";

const getInitialDark = () => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(THEME_KEY) === "dark";
};

const initialState = { darkMode: false };

const themeReducer = (state, action) => {
  switch (action.type) {
    case "LIGHTMODE":
      return { darkMode: false };
    case "DARKMODE":
      return { darkMode: true };
    case "TOGGLE":
      return { darkMode: !state.darkMode };
    case "INIT":
      return { darkMode: action.payload };
    default:
      return state;
  }
};

export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  useEffect(() => {
    dispatch({ type: "INIT", payload: getInitialDark() });
  }, []);

  useEffect(() => {
    const theme = state.darkMode ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    // Keep animated nodes fully visible after theme switch (avoid washed-out text)
    document.querySelectorAll("[data-helium-animation]").forEach((el) => {
      el.style.opacity = "1";
      el.style.filter = "none";
    });
  }, [state.darkMode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
}
