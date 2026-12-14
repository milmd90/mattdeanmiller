import React, { Component } from 'react';
import { Outlet } from 'react-router-dom';

import Header from './Header';
import Footer from './Footer';

class Base extends Component {
    render() {
        return (
            <div>
                <Header/>
                <Outlet />
                <Footer/>
            </div>
        );
    }
};

export default Base;
