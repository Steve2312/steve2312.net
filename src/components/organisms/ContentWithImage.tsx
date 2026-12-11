import React from 'react';
import { PrismicContentWithImage } from '../../types/prismic.types.ts';
import Heading from '../atoms/Heading.tsx';
import { HeadingType } from '../../types/components.types.ts';
import BodyText from '../atoms/BodyText.tsx';
import SafeArea from '../molecules/SafeArea.tsx';

type Props = {
    prismicContentWithImage: PrismicContentWithImage;
};

const ContentWithImage: React.FC<Props> = ({ prismicContentWithImage }) => {
    return (
        <section className="border-t border-divider">
            <SafeArea
                className={`flex items-center gap-10 md:gap-16 ${
                    prismicContentWithImage.primary.content_position == 'left'
                        ? 'flex-col md:flex-row'
                        : 'flex-col-reverse md:flex-row-reverse'
                }`}
            >
                <div className="min-w-0 flex-1">
                    <Heading
                        level={2}
                        type={HeadingType.HEADING}
                        className="mb-8"
                    >
                        {prismicContentWithImage.primary.heading[0]?.text}
                    </Heading>
                    <BodyText
                        className="leading-8"
                        field={prismicContentWithImage.primary.content}
                    />
                </div>
                <div className="min-w-0 w-full flex-1">
                    <img
                        src={prismicContentWithImage.primary.image.url}
                        alt={prismicContentWithImage.primary.image.alt ?? ''}
                        className="aspect-4/3 w-full border border-divider object-cover"
                    />
                </div>
            </SafeArea>
        </section>
    );
};

export default ContentWithImage;
