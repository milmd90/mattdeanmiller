import React, { Component } from 'react';

class Home extends Component {
    render() {
        return (
            <div className="page">
                <div className='post'>
                    <div className="post-body">
                        <p className="center">
                            Hello! <br/>
                            I am a Full Stack Web Developer living in Los Angeles, California. <br/>
                            This site serves as a portfolio of my work.<br/>
                            Feel free to view the source code on
                            <a className="show-link" target="_blank"
                                href="https://github.com/milmd90/"> GitHub</a>.
                        </p>
                    </div>
                </div>
            </div>
        );
    }
};

export default Home;
