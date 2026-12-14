import { Component, type FormEvent } from 'react';
import Comment from './Comment';

interface CommentSectionProps {
    post: string;
}

interface CommentData {
    author: string;
    time: string;
    text: string;
}

interface CommentSectionState {
    comments: CommentData[];
}

class CommentSection extends Component<CommentSectionProps, CommentSectionState> {
    state: CommentSectionState = { comments: [] };

    onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const textarea = event.currentTarget.querySelector<HTMLTextAreaElement>('textarea');
        const text = textarea?.value.trim();
        if (!text) return;

        const comment: CommentData = {
            author: 'author',
            time: new Date().toLocaleDateString(),
            text,
        };

        this.setState(({ comments }) => ({ comments: [comment, ...comments] }));
        if (textarea) textarea.value = '';
    };

    render() {
        return (
            <div id={this.props.post} className="comment-section">
                <div><h4>Comments</h4></div>
                <div className="new-comment">
                    <form onSubmit={this.onSubmit}>
                        <textarea />
                        <button type="submit">Submit</button>
                    </form>
                </div>
                <div className="comments">
                    {this.state.comments.map((comment) => (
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
}

export default CommentSection;
