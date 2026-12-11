import React, { useCallback, useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { ThemeContext, type Theme } from './hooks/useTheme.ts';

const getSystemTheme = (): boolean =>
    window.matchMedia('(prefers-color-scheme: dark)').matches;

const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
    const [preference, setPreference] = useState<Theme | null>(() => {
        const saved = document.documentElement.dataset.themePreference;
        return saved === 'light' || saved === 'dark' ? saved : null;
    });
    const [storageAvailable, setStorageAvailable] = useState(
        () => document.documentElement.dataset.themeStorage === 'available'
    );
    const followsSystem = preference === null && storageAvailable;
    const subscribe = useCallback((onChange: () => void) => {
        if (!followsSystem) {
            return () => {};
        }

        const media = window.matchMedia('(prefers-color-scheme: dark)');
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, [followsSystem]);
    const systemIsDark = useSyncExternalStore(subscribe, getSystemTheme);
    const theme: Theme = preference ?? (
        !storageAvailable || systemIsDark ? 'dark' : 'light'
    );

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
    }, [theme]);

    const toggleTheme = (): void => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setPreference(nextTheme);

        if (storageAvailable) {
            try {
                localStorage.setItem('theme', nextTheme);
            } catch (error) {
                setStorageAvailable(false);
                console.warn('Theme preference could not be saved; switching for this visit.', error);
            }
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
