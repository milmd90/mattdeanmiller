import './footer.scss';

import React from 'react';

function Footer() {
    return (
        <div className='footer'>
            <a className='fa fa-github' href='https://github.com/milmd90' target='_blank' rel='noopener noreferrer' aria-label='GitHub'></a>
            <a className='fa fa-linkedin' href='https://www.linkedin.com/in/milmd90' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'></a>
            <a className='fa fa-envelope' href='mailto:milmd90@gmail.com' aria-label='Email'></a>
        </div>
    );
}

export default Footer;
