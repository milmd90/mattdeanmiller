import React from 'react';
import './footer.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <div className='footer'>
      <a
        href='https://github.com/milmd90'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='GitHub'
      >
        <FontAwesomeIcon icon={faGithub} aria-hidden='true' />
      </a>
      <a
        href='https://www.linkedin.com/in/milmd90'
        target='_blank'
        rel='noopener noreferrer'
        aria-label='LinkedIn'
      >
        <FontAwesomeIcon icon={faLinkedin} aria-hidden='true' />
      </a>
      <a href='mailto:milmd90@gmail.com' aria-label='Email'>
        <FontAwesomeIcon icon={faEnvelope} aria-hidden='true' />
      </a>
    </div>
  );
}

export default Footer;
