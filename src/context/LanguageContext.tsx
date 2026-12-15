"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";
import { translations } from "@/src/data/translations";
import type { SiteLanguage } from "@/src/lib/site-language";
import { usePathname } from "next/navigation";
import { alternatePath, internalPath } from "@/src/lib/routes";

type Language = SiteLanguage;

interface LanguageContextProps {
    language: Language;
    toggleLanguage: () => void;
    t: typeof translations.es;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);
const LANGUAGE_STORAGE_KEY = "language";
const LANGUAGE_CHANGE_EVENT = "language-change";

function getCookieLanguage(): Language | null {
    const match = document.cookie.match(/(?:^|;\s*)language=(es|en)(?:;|$)/);
    return match?.[1] as Language | undefined ?? null;
}

function getStoredLanguage(initialLanguage: Language): Language {
    if (typeof window === "undefined") {
        return initialLanguage;
    }

    const cookieLanguage = getCookieLanguage();
    if (cookieLanguage) return cookieLanguage;
    try {
        const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (saved === "es" || saved === "en") return saved;
    } catch {
        // Private browsing may disable storage; the server choice still works.
    }
    return initialLanguage;
}

function subscribe(onStoreChange: () => void) {
    if (typeof window === "undefined") {
        return () => undefined;
    }

    const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === LANGUAGE_STORAGE_KEY) {
            onStoreChange();
        }
    };

    const handleLanguageChange = () => {
        onStoreChange();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(LANGUAGE_CHANGE_EVENT, handleLanguageChange);

    return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleLanguageChange);
    };
}

/**
 * fixed: el idioma lo decide la dirección (sitio público: /... en español, /en/... en inglés).
 * Cambiar de idioma lleva a la misma página en el otro idioma. Sin fixed (portal, operaciones) se mantiene
 * la elección guardada en la cookie.
 */
export function LanguageProvider({ children, initialLanguage, fixed = false }: { children: ReactNode; initialLanguage: Language; fixed?: boolean }) {
    const storedLanguage = useSyncExternalStore<Language>(
        subscribe,
        () => getStoredLanguage(initialLanguage),
        () => initialLanguage
    );
    const language = fixed ? initialLanguage : storedLanguage;

    const toggleLanguage = () => {
        const nextLang = language === "es" ? "en" : "es";
        document.cookie = `language=${nextLang}; Path=/; Max-Age=31536000; SameSite=Lax`;
        if (fixed) {
            window.location.assign(alternatePath(window.location.pathname) + window.location.hash);
            return;
        }
        try {
            window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
        } catch {
            // The cookie is enough to persist the manual selection.
        }
        window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
    };

    const pathname = usePathname();
    useEffect(() => {
        // En el sitio público manda el idioma de la dirección (el proveedor fijo de app/[lang]);
        // el proveedor general no lo pisa con la cookie.
        if (!fixed && pathname && internalPath(pathname)) return;
        document.documentElement.lang = language;
    }, [language, fixed, pathname]);

    useEffect(() => {
        if (getCookieLanguage()) return;
        try {
            const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
            if (saved === "es" || saved === "en") {
                document.cookie = `language=${saved}; Path=/; Max-Age=31536000; SameSite=Lax`;
            }
        } catch {
            // No migration is needed if storage is unavailable.
        }
    }, []);

    const t = translations[language];

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
