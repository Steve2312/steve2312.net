import { PrismicTimeline } from '../../types/prismic.types.ts';
import React from 'react';
import Heading from '../atoms/Heading.tsx';
import { HeadingType } from '../../types/components.types.ts';
import BodyText from '../atoms/BodyText.tsx';
import SafeArea from '../molecules/SafeArea.tsx';
import TimelineItem from '../molecules/TimelineItem.tsx';

type Props = {
    prismicTimeline: PrismicTimeline;
};
const Timeline: React.FC<Props> = ({ prismicTimeline }) => {
    return (
        <section className="border-t border-divider">
            <SafeArea className="grid gap-12 md:grid-cols-5 md:gap-16">
                <div className="min-w-0 md:col-span-2 lg:sticky lg:top-28 lg:self-start">
                    <Heading
                        level={2}
                        type={HeadingType.HEADING}
                        className="mb-8"
                    >
                        {prismicTimeline.primary.heading[0]?.text}
                    </Heading>
                    <BodyText
                        className="leading-8"
                        field={prismicTimeline.primary.content}
                    />
                </div>
                <ol className="min-w-0 md:col-span-3 ml-1.5">
                    {prismicTimeline.items.map((prismicTimelineItem, index) => (
                        <TimelineItem
                            key={index}
                            prismicTimelineItem={prismicTimelineItem}
                            isFirst={index == 0}
                            isLast={index == prismicTimeline.items.length - 1}
                        />
                    ))}
                </ol>
            </SafeArea>
        </section>
    );
};

export default Timeline;
