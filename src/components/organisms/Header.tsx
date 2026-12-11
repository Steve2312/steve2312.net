import React, { useEffect, useRef, useState } from 'react';
import Heading from '../atoms/Heading.tsx';
import { HeadingType } from '../../types/components.types.ts';
import { PrismicHomePage } from '../../types/prismic.types.ts';
import SafeArea from '../molecules/SafeArea.tsx';

type Props = {
    prismicHomePage: PrismicHomePage;
};

const Header: React.FC<Props> = ({ prismicHomePage }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [prefersReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const syncPlayback = (event: MediaQueryListEvent): void => {
            if (event.matches) {
                videoRef.current?.pause();
            } else {
                void videoRef.current?.play();
            }
        };

        query.addEventListener('change', syncPlayback);
        return () => query.removeEventListener('change', syncPlayback);
    }, []);

    return (
        <header className="bg-paper pt-16">
            <SafeArea className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="min-w-0 lg:col-span-5">
                    <Heading
                        level={2}
                        type={HeadingType.SUB_TITLE}
                        className="mb-6 text-accent"
                    >
                        {prismicHomePage.data.greeting}
                    </Heading>
                    <Heading level={1} type={HeadingType.TITLE}>
                        {prismicHomePage.data.title[0]?.text}
                    </Heading>
                </div>
                <div className="min-w-0 lg:col-span-7">
                    <video
                        ref={videoRef}
                        className="aspect-4/3 w-full border border-divider bg-paper-raised object-cover object-center"
                        src={prismicHomePage.data.video.url}
                        autoPlay={!prefersReducedMotion}
                        muted
                        loop
                        playsInline
                        aria-hidden="true"
                        tabIndex={-1}
                    />
                </div>
            </SafeArea>
        </header>
    );
};

export default Header;
