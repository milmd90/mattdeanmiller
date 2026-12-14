import React, { Component, type ReactNode } from 'react';

import Section from './Section';

interface PageProps {
    type?: ReactNode;
}

class Page extends Component<PageProps> {
    render() {
        return (
            <div>
                <div>{this.props.type}</div>
                <Section className="bkg-blue" />
                <Section className="bkg-orange" />
                <Section className="bkg-green" />
            </div>
        );
    }
}

export default Page;
