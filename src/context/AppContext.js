import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { palettes } from '../theme';

const KEY = '@comedian/state/v1';

const defaults = {
  favorites: [], // { id, at }
  history: [], // { id, at, read }
  settings: {
    favoriteStyle: 'todas',
    perTime: 1,
    nightMode: true,
    improperLanguage: false,
    dailyJoke: true,
    dailyTime: '09:00',
  },
  seenWarning: false,
};

const Ctx = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(defaults);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const saved = JSON.parse(raw);
          setState({ ...defaults, ...saved, settings: { ...defaults.settings, ...saved.settings } });
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const api = useMemo(() => {
    const isFavorite = (id) => state.favorites.some((f) => f.id === id);
    return {
      ...state,
      loaded,
      colors: state.settings.nightMode ? palettes.dark : palettes.light,
      isFavorite,
      toggleFavorite: (id) =>
        setState((s) => ({
          ...s,
          favorites: s.favorites.some((f) => f.id === id)
            ? s.favorites.filter((f) => f.id !== id)
            : [{ id, at: Date.now() }, ...s.favorites],
        })),
      addHistory: (id) =>
        setState((s) => ({
          ...s,
          history: [{ id, at: Date.now(), read: false }, ...s.history.filter((h) => h.id !== id)].slice(0, 200),
        })),
      markRead: (id) =>
        setState((s) => ({
          ...s,
          history: s.history.map((h) => (h.id === id ? { ...h, read: true } : h)),
        })),
      clearHistory: () => setState((s) => ({ ...s, history: [] })),
      setSetting: (key, value) => setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } })),
      setSeenWarning: () => setState((s) => ({ ...s, seenWarning: true })),
    };
  }, [state, loaded]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);
