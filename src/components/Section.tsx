import React from 'react';

interface SectionProps {
    className?: string;
}

function Section({ className }: SectionProps) {
    return <div className={className}></div>;
}

export default Section;
