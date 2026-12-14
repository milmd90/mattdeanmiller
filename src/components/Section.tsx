import React, { Component } from 'react';

interface SectionProps {
    className?: string;
}

class Section extends Component<SectionProps> {
    render() {
        return (
            <div className={this.props.className}>

            </div>
        );
    }
};

export default Section;
