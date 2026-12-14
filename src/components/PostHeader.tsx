import React, { Component, type ReactNode } from 'react';

interface PostHeaderProps {
    title: ReactNode;
    created?: string;
    link?: string;
}

class PostHeader extends Component<PostHeaderProps> {
    private readonly title: ReactNode;

    constructor(props: PostHeaderProps) {
        super(props);
        this.title = props.link ? <a href={props.link}>{props.title}</a> : props.title;
    }

    render() {
        return (
            <div className="post-header">
                <div className="post-created">{this.props.created}</div>
                <div className="post-title">{this.title}</div>
            </div>
        );
    }
}

export default PostHeader;
