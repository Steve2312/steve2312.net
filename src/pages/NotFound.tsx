import { useTranslation } from 'react-i18next';
import React from 'react';
import Navigation from '../components/organisms/Navigation.tsx';
import SafeArea from '../components/molecules/SafeArea.tsx';

const NotFound: React.FC = () => {
    const { t } = useTranslation();

    return (
        <>
            <Navigation threshold={0} />
            <main className="pt-16">
                <SafeArea>
                    <h1 className="mb-6 text-8xl font-bold leading-none tracking-tight text-accent md:text-9xl">
                        404
                    </h1>
                    <p className="max-w-xl text-xl text-ink md:text-2xl wrap-break-word">
                        {t('error-404-not-found')}
                    </p>
                </SafeArea>
            </main>
        </>
    );
};

export default NotFound;
