import { Link } from 'react-router-dom';
import './header.scss';

function Header() {
    return (
        <div className='header'>
            <Link to='/'>
                <div className='header-main'>
                    <div className='logo'>
                        <img src='/assets/logo/logo_black.png' alt='MDM' useMap='#logomap' />
                        <map name='logomap'>
                            <area className='logomap' shape='circle' coords='100,100,100' />
                        </map>
                    </div>
                    <div className='header-main-text'>MATT DEAN MILLER</div>
                </div>
            </Link>
            <div className='header-links'>
                <div className='header-link'><Link to='/about'>ABOUT</Link></div>
                <div className='header-link'><Link to='/projects'>PROJECTS</Link></div>
                <div className='header-link'><Link to='/tutoring'>TUTORING</Link></div>
            </div>
        </div>
    );
}

export default Header;
