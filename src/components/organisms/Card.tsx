import React from 'react';
import Link from '../atoms/Link.tsx';
import SafeArea from '../molecules/SafeArea.tsx';
import { PrismicCard } from '../../types/prismic.types.ts';

type Props = {
    prismicCard: PrismicCard;
};

const Card: React.FC<Props> = (props) => {
    return (
        <section className="border-t border-divider">
            <SafeArea>
                <div className="flex flex-col gap-8 border border-divider bg-paper-raised p-8 md:gap-10 md:p-14">
                    <hr className="w-12 border-0 border-t-2 border-accent" />
                    <p className="max-w-3xl text-2xl font-medium leading-snug tracking-tight text-ink md:text-4xl wrap-break-word">
                        {props.prismicCard.primary.text}
                    </p>
                    <Link>{props.prismicCard.primary.link_anchor}</Link>
                </div>
            </SafeArea>
        </section>
    );
};

export default Card;
