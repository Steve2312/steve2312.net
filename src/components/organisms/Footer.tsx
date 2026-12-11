import { useTranslation } from 'react-i18next';
import React from 'react';
import SafeArea from '../molecules/SafeArea.tsx';

const Footer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <footer className="border-t border-divider bg-paper">
            <SafeArea
                compact
                className="flex flex-col gap-2 text-sm tracking-wide text-ink-muted md:flex-row md:items-center md:justify-between"
            >
                <span>{t('all-rights-reserved', { name: 'Stefan So' })}</span>
                <span>2026 - 2027</span>
            </SafeArea>
        </footer>
    );
};

export default Footer;
