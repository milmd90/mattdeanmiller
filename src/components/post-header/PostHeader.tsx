import type { ReactNode } from 'react';
import './post-header.scss';

interface PostHeaderProps {
    title: ReactNode;
    created?: string;
    link?: string;
}

function PostHeader({ title, created, link }: PostHeaderProps) {
    const heading = link ? <a href={link}>{title}</a> : title;

    return (
        <div className='post-header'>
            <div className='post-created'>{created}</div>
            <div className='post-title'>{heading}</div>
        </div>
    );
}

export default PostHeader;
