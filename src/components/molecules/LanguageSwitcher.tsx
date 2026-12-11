import { useTranslation } from 'react-i18next';
import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const LanguageSwitcher: React.FC = () => {
    const { i18n } = useTranslation();

    const [show, setShow] = useState(false);
    const menuId = useId();
    const containerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!show) {
            return;
        }

        const closeOnOutsidePress = (event: PointerEvent): void => {
            if (!containerRef.current?.contains(event.target as Node)) {
                setShow(false);
            }
        };

        document.addEventListener('pointerdown', closeOnOutsidePress);
        return () =>
            document.removeEventListener('pointerdown', closeOnOutsidePress);
    }, [show]);

    const getLanguageLabel = (language: string): string => {
        switch (language) {
            case 'en':
                return 'ENG';
            case 'jp':
                return '日本';
            case 'kr':
                return '한글';
            case 'zh':
                return '中文';
            default:
                return language.toUpperCase();
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent): void => {
        if (event.key === 'Escape' && show) {
            event.stopPropagation();
            setShow(false);
            toggleRef.current?.focus();
        }
    };

    const handleBlur = (event: React.FocusEvent): void => {
        if (!containerRef.current?.contains(event.relatedTarget as Node)) {
            setShow(false);
        }
    };

    return (
        <div
            className="relative"
            ref={containerRef}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
        >
            <button
                type="button"
                ref={toggleRef}
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-divider px-4 text-sm md:text-base font-bold tracking-wider text-ink transition-colors hover:border-ink"
                aria-expanded={show}
                aria-controls={menuId}
                onClick={() => setShow(!show)}
            >
                {getLanguageLabel(i18n.language)}
            </button>
            {show && (
                <ul
                    id={menuId}
                    className="absolute right-0 top-full z-10 mt-2 min-w-full border border-divider bg-paper-raised shadow-sm"
                >
                    {i18n.languages
                        .filter((language) => language !== i18n.language)
                        .map((language) => (
                            <li key={language}>
                                <Link
                                    to={'/' + language}
                                    reloadDocument
                                    className="flex min-h-11 items-center justify-end whitespace-nowrap px-4 text-sm md:text-base font-bold tracking-wider text-ink transition-colors hover:text-accent hover:underline underline-offset-4"
                                >
                                    {getLanguageLabel(language)}
                                </Link>
                            </li>
                        ))}
                </ul>
            )}
        </div>
    );
};

export default LanguageSwitcher;
