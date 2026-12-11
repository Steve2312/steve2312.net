import React from 'react';
import { useTranslation } from 'react-i18next';
import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from '../hooks/useTheme.ts';

const ThemeSwitcher: React.FC = () => {
    const { t } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-divider text-ink transition-colors hover:border-ink"
            aria-label={t('dark-mode')}
            aria-pressed={isDark}
            title={t(isDark ? 'switch-to-light-mode' : 'switch-to-dark-mode')}
            onClick={toggleTheme}
        >
            {isDark ? (
                <LuSun className="size-5" aria-hidden="true" />
            ) : (
                <LuMoon className="size-5" aria-hidden="true" />
            )}
        </button>
    );
};

export default ThemeSwitcher;
