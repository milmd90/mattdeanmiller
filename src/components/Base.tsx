import { Outlet } from 'react-router-dom';

import Header from './header/Header';
import Footer from './footer/Footer';

function Base() {
    return (
        <div>
            <Header />
            <div className='page'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}

export default Base;
