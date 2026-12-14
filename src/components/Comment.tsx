import React from 'react';

interface CommentProps {
    author?: string;
    time?: string;
    text?: string;
}

function Comment({ author, time, text }: CommentProps) {
    if (!text?.length) return null;

    return (
        <div className="comment">
            <div className="comment-header">
                <span className="comment-author">{author}</span>
                <span className="comment-time">{time}</span>
            </div>
            <div className="comment-text">{text}</div>
        </div>
    );
}

export default Comment;
