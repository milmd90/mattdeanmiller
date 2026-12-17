import { Link } from 'react-router-dom';
import './header.scss';

function Header() {
    return (
        <div className='header'>
            <Link to='/'>
                <div className='header-main'>
                  MATT DEAN MILLER
                </div>
            </Link>
            <div className='header-links'>
                <div className='header-link'><Link to='/about'>RESUME & CV</Link></div>
                <div className='header-link'><Link to='/projects'>PORTFOLIO</Link></div>
                <div className='header-link'><Link to='/tutoring'>TUTORING</Link></div>
            </div>
        </div>
    );
}

export default Header;
