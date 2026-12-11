import LanguageSwitcher from '../molecules/LanguageSwitcher.tsx';
import ThemeSwitcher from '../molecules/ThemeSwitcher.tsx';
import React, { useEffect, useRef, useState } from 'react';

type Props = {
    threshold: number;
};
const Navigation: React.FC<Props> = (props) => {
    const navigationRef = useRef<HTMLElement>(null);
    const [passedThreshold, setPassedThreshold] = useState(
        props.threshold == 0
    );

    useEffect(() => {
        const checkThreshold = (event: Event): void => {
            const target = event.currentTarget as Window;
            const delta =
                props.threshold -
                target.scrollY -
                (navigationRef.current?.clientHeight || 0);

            if (delta > 0 && passedThreshold) {
                setPassedThreshold(false);
            } else if (delta <= 0 && !passedThreshold) {
                setPassedThreshold(true);
            }
        };

        window.addEventListener('scroll', checkThreshold);
        return () => window.removeEventListener('scroll', checkThreshold);
    }, [navigationRef, passedThreshold, props.threshold]);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 bg-paper border-b transition-[border-color,box-shadow] ${
                passedThreshold
                    ? 'border-ink/30 shadow-sm'
                    : 'border-divider shadow-none'
            }`}
            ref={navigationRef}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-8 lg:px-12">
                <span className="text-base md:text-lg font-bold tracking-tight">
                    Steve2312
                </span>
                <div className="flex items-center gap-3">
                    <ThemeSwitcher />
                    <LanguageSwitcher />
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
