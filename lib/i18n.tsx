"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Lang = "en" | "ur";

export type BiText = {
  en: string;
  ur: string;
};

type PrefsSnapshot = {
  lang: Lang;
  easyMode: boolean;
};

const SERVER_PREFS: PrefsSnapshot = { lang: "en", easyMode: false };
const LANG_KEY = "fw-lang";
const EASY_KEY = "fw-easy-mode";

let clientCache: PrefsSnapshot | null = null;
const listeners = new Set<() => void>();

function readClientPrefs(): PrefsSnapshot {
  if (clientCache) return clientCache;
  let lang: Lang = "en";
  let easyMode = false;
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "ur") lang = savedLang;
    easyMode = localStorage.getItem(EASY_KEY) === "1";
  } catch {
    // ignore
  }
  clientCache = { lang, easyMode };
  return clientCache;
}

function writeClientPrefs(next: PrefsSnapshot) {
  clientCache = next;
  try {
    localStorage.setItem(LANG_KEY, next.lang);
    localStorage.setItem(EASY_KEY, next.easyMode ? "1" : "0");
  } catch {
    // ignore
  }
  listeners.forEach((fn) => fn());
}

function subscribePrefs(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerPrefs() {
  return SERVER_PREFS;
}

type I18nContextValue = {
  lang: Lang;
  isRtl: boolean;
  easyMode: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  toggleEasyMode: () => void;
  t: (en: string, ur: string) => string;
  pick: (value: BiText) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribePrefs,
    readClientPrefs,
    getServerPrefs,
  );
  const { lang, easyMode } = prefs;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "ur" ? "ur-PK" : "en-PK";
    root.dir = lang === "ur" ? "rtl" : "ltr";
    if (easyMode) {
      root.dataset.easy = "true";
    } else {
      delete root.dataset.easy;
    }
  }, [lang, easyMode]);

  const setLang = useCallback((nextLang: Lang) => {
    const cur = readClientPrefs();
    writeClientPrefs({ ...cur, lang: nextLang });
  }, []);

  const toggleLang = useCallback(() => {
    const cur = readClientPrefs();
    writeClientPrefs({ ...cur, lang: cur.lang === "en" ? "ur" : "en" });
  }, []);

  const toggleEasyMode = useCallback(() => {
    const cur = readClientPrefs();
    writeClientPrefs({ ...cur, easyMode: !cur.easyMode });
  }, []);

  const t = useCallback(
    (en: string, ur: string) => (lang === "ur" ? ur : en),
    [lang],
  );

  const pick = useCallback(
    (value: BiText) => (lang === "ur" ? value.ur : value.en),
    [lang],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      isRtl: lang === "ur",
      easyMode,
      setLang,
      toggleLang,
      toggleEasyMode,
      t,
      pick,
    }),
    [lang, easyMode, setLang, toggleLang, toggleEasyMode, t, pick],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
