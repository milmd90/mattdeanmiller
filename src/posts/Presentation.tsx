import React, { Component } from 'react';
import PostHeader from '../components/PostHeader';

interface PresentationProps {
    link?: string;
}

class Presentation extends Component<PresentationProps> {
    render() {
        return (
            <div className="post post-color">
                <PostHeader
                    title="Presentation"
                    link={this.props.link}
                    created="27 August 2017"
                />
                <div className="grid-wrapper div-nest">
                    <div className="grid-8">
                        <p>
                            I gave a presentation on the Kings County Housing dataset in the Machine Learning course at SMU.
                        </p>
                        <p>
                            My presentation slides are available for download
                            <a
                                className="show-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://drive.google.com/file/d/0B9M8gvCUnx5_UWNSTkRzZy00Sjg/view?usp=sharing"
                            > here</a>.
                        </p>
                        <p>
                            I used the Jupyter Notebook, scikit-learn, and Python to present these ideas.
                        </p>
                    </div>
                    <div className="grid-4">
                        <img
                            className="center"
                            src="/assets/datascience/learningfromdata.jpg"
                            alt="Learning from data"
                        />
                    </div>
                </div>
            </div>
        );
    }
}

export default Presentation;
