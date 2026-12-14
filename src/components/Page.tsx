import type { ReactNode } from 'react';
import Section from './Section';

interface PageProps {
    type?: ReactNode;
}

function Page({ type }: PageProps) {
    return (
        <div>
            <div>{type}</div>
            <Section className="bkg-blue" />
            <Section className="bkg-orange" />
            <Section className="bkg-green" />
        </div>
    );
}

export default Page;
