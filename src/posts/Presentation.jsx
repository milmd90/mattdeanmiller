import React, { Component } from 'react';
import Page from '../components/Page';

class Presentation extends Component {
    render() {
        return (
            <Page
                title="Presentation"
                created="27 August 2017"
                link="/posts/presentation"
                content={
                    <div>
                        <p>
                            I gave a presentation on the Kings County Housing dataset in the Machine Learning course at SMU.
                        </p>
                        <p>
                            My presentation slides are available for download
                            <a className="show-link" target="_blank"
                                href="https://drive.google.com/file/d/0B9M8gvCUnx5_UWNSTkRzZy00Sjg/view?usp=sharing"> here</a>.
                        </p>
                    </div>
                }
                footer={
                    <div className="grid-wrapper div-nest">
                        <div className="grid-8">
                            <p>
                                I used the Jupyter Notebook, scikit-learn, and Python to present these ideas.
                            </p>
                        </div>
                        <div className="grid-4">
                            <img className="center" src="/assets/datascience/learningfromdata.jpg" alt="Learning from data" />
                        </div>
                    </div>
                }
            />
        );
    }
}

export default Presentation;
