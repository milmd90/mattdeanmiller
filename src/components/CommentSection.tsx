import { useState, type FormEvent } from 'react';
import Comment from './Comment';

interface CommentSectionProps {
    post: string;
}

interface CommentData {
    author: string;
    time: string;
    text: string;
}

function CommentSection({ post }: CommentSectionProps) {
    const [comments, setComments] = useState<CommentData[]>([]);

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const textarea = event.currentTarget.querySelector<HTMLTextAreaElement>('textarea');
        const text = textarea?.value.trim();
        if (!text) return;

        const comment: CommentData = {
            author: 'author',
            time: new Date().toLocaleDateString(),
            text,
        };

        setComments((current) => [comment, ...current]);
        if (textarea) textarea.value = '';
    };

    return (
        <div id={post} className="comment-section">
            <div><h4>Comments</h4></div>
            <div className="new-comment">
                <form onSubmit={onSubmit}>
                    <textarea />
                    <button type="submit">Submit</button>
                </form>
            </div>
            <div className="comments">
                {comments.map((comment) => (
                    <Comment
                        key={`${comment.time}-${comment.text}`}
                        author={comment.author}
                        time={comment.time}
                        text={comment.text}
                    />
                ))}
            </div>
        </div>
    );
}

export default CommentSection;
