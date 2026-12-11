import React from 'react';

type Props = {
    className?: string;
    children?: React.ReactNode;
    compact?: boolean;
};
const SafeArea: React.FC<Props> = (props) => {
    return (
        <div
            className={`${props.className ?? ''} max-w-7xl mx-auto px-6 md:px-8 lg:px-12 ${
                props.compact ? 'py-8 md:py-10' : 'py-16 md:py-20 lg:py-28'
            }`}
        >
            {props.children}
        </div>
    );
};

export default SafeArea;
