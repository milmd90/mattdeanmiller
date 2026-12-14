import React, { Component } from 'react';
import $ from 'jquery';
import Comment from './Comment';

class CommentSection extends Component {
    constructor(props) {
        super(props);
        this.state = { comments: [] };
    }

    onSubmit(e) {
        e.preventDefault();

        var d = new Date();
        var comment = {
            'author': "author",
            'time': d.toLocaleDateString(),
            'text': $('.new-comment textarea').val(),
        };

        this.setState({
            comments: [comment].concat(this.state.comments)
        });
    }

    render() {
        return (
            <div id={this.props.post} className="comment-section">
                <div><h4>Comments</h4></div>
                <div className="new-comment">
                    <form onSubmit={this.onSubmit.bind(this)}>
                        <textarea />
                        <button type="submit">Submit</button>
                    </form>
                </div>
                <div className="comments">
                    {this.state.comments.map((comment) => {
                        return (
                            <Comment key={`${comment.time}-${comment.text}`} author={comment.author}
                                     time={comment.time}
                                     text={comment.text}
                            />
                        );
                    })}
                </div>
            </div>
        );
    }
};

export default CommentSection;
