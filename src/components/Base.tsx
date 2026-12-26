import { Outlet } from 'react-router-dom';

import Header from './header/Header';

function Base() {
    return (
        <div>
            <Header />
            <div className='page'>
                <Outlet />
            </div>
        </div>
    );
}

export default Base;
