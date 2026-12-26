import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChalkboardUser, faHouse, faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { faFileLines,  } from '@fortawesome/free-regular-svg-icons';
import './header.scss';

function Header() {
    return (
        <div className='header'>
            <div className='desktop-header'>
                <div className='header-main'>
                    <Link to='/'>
                        MATT DEAN MILLER
                    </Link>
                </div>
                <div className='header-links'>
                    <Link to='/about'>RESUME & CV</Link>
                    <Link to='/projects'>PORTFOLIO</Link>
                    {/* <Link to='/tutoring'>TUTORING</Link> */}
                </div>
            </div>
            <div className='mobile-header'>
                <div className='header-links'>
                    <Link to='/' aria-label='Home' title='Home'>
                        <FontAwesomeIcon icon={faHouse} aria-hidden='true' />
                    </Link>
                    <Link to='/about' aria-label='Resume and CV' title='Resume and CV'>
                        <FontAwesomeIcon icon={faFileLines} aria-hidden='true' />
                    </Link>
                    <Link to='/projects' aria-label='Portfolio' title='Portfolio'>
                        <FontAwesomeIcon icon={faBriefcase} aria-hidden='true' />
                    </Link>
                    {/* <Link to='/tutoring' aria-label='Tutoring' title='Tutoring'>
                        <FontAwesomeIcon icon={faChalkboardUser} aria-hidden='true' />
                    </Link> */}
                </div>
            </div>
        </div>
    );
}

export default Header;
