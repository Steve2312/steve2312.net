import React from 'react';
import { HeadingType } from '../../types/components.types.ts';

type Props = {
    type: HeadingType;
    level: 1 | 2 | 3 | 4 | 5 | 6;
    children?: React.ReactNode;
    className?: string;
};
const Heading: React.FC<Props> = (props) => {
    const Tag = `h${props.level}` as `h${Props['level']}`;

    const getClasses = (type: HeadingType): string => {
        switch (type) {
            case HeadingType.TITLE:
                return 'text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight wrap-break-word';
            case HeadingType.SUB_TITLE:
                return 'text-lg md:text-xl lg:text-2xl font-medium leading-snug wrap-break-word';
            case HeadingType.HEADING:
                return 'text-3xl md:text-5xl font-bold leading-tight tracking-tight wrap-break-word';
            case HeadingType.CARD_HEADING:
                return 'text-xl font-bold leading-snug wrap-break-word';
            case HeadingType.CARD_SUB_HEADING:
                return 'text-base font-semibold leading-snug wrap-break-word';
        }
    };

    return (
        <Tag className={`${props.className ?? ''} ${getClasses(props.type)}`}>
            {props.children}
        </Tag>
    );
};

export default Heading;
