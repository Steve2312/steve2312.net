import Heading from '../atoms/Heading.tsx';
import { HeadingType } from '../../types/components.types.ts';
import BodyText from '../atoms/BodyText.tsx';
import Link from '../atoms/Link.tsx';
import React from 'react';
import { PrismicTimelineItem } from '../../types/prismic.types.ts';

type Props = {
    prismicTimelineItem: PrismicTimelineItem;
    isFirst?: boolean;
    isLast?: boolean;
};

const TimelineItem: React.FC<Props> = ({
    prismicTimelineItem,
    isFirst,
    isLast,
}) => {
    return (
        <li
            className={`relative min-w-0 border-l border-divider pl-8 ${
                isLast ? 'pb-0' : 'pb-12'
            }`}
        >
            <span
                aria-hidden="true"
                className={`absolute -left-[6px] top-1.5 size-[11px] rounded-full border border-accent ${
                    isFirst ? 'bg-accent' : 'bg-paper'
                }`}
            ></span>
            <span className="block mb-3 text-sm font-medium tracking-wide text-ink-muted">
                {prismicTimelineItem.begin_date} -{' '}
                {prismicTimelineItem.end_date}
            </span>
            <Heading
                level={3}
                type={HeadingType.CARD_HEADING}
                className="mb-2"
            >
                {prismicTimelineItem.company[0]?.text}
            </Heading>
            <BodyText
                className="mb-4 leading-7"
                field={prismicTimelineItem.company_description}
            />
            <div className="mt-4 border-t border-divider pt-4">
                <Heading
                    level={4}
                    type={HeadingType.CARD_SUB_HEADING}
                    className="mb-2"
                >
                    {prismicTimelineItem.position[0]?.text}
                </Heading>
                <BodyText
                    className="mb-4 leading-7"
                    field={prismicTimelineItem.position_description}
                />
                <Link>{prismicTimelineItem.link_anchor}</Link>
            </div>
        </li>
    );
};

export default TimelineItem;
