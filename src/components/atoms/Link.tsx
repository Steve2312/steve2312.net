import React from 'react';

type Props = {
    className?: string;
    children?: React.ReactNode;
};
const Link: React.FC<Props> = (props) => {
    // No destination is supplied by the CMS model, so the label is rendered
    // as plain text instead of an inert anchor.
    if (!props.children) {
        return null;
    }

    return (
        <span
            className={`inline-block mr-auto border-b border-accent pb-0.5 font-medium text-accent wrap-break-word ${
                props.className ?? ''
            }`}
        >
            {props.children}
        </span>
    );
};

export default Link;
