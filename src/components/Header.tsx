import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function Header() {
    const logoDiv = useRef<HTMLDivElement>(null);
    const logo = useRef<HTMLImageElement>(null);
    const links = useRef<HTMLDivElement>(null);
    const map = useRef<HTMLAreaElement>(null);

    useEffect(() => {
        const scrollMax = 150;
        const logoMax = 200;
        const logoMin = 80;
        const width = 600;

        const setPositions = () => {
            const scroll = window.scrollY;
            const center = window.innerWidth / 2;
            const transition = Math.min(scroll / scrollMax, 1);

            if (logoDiv.current) {
                logoDiv.current.style.top = `${80 * (1 - transition)}px`;
                logoDiv.current.style.left = `${(center - logoMax / 2) * (1 - transition)}px`;
                logoDiv.current.style.margin = '0';
            }

            const size = logoMax - ((logoMax - logoMin) * transition);
            if (logo.current) {
                logo.current.style.width = `${size}px`;
                logo.current.style.height = `${size}px`;
            }

            if (map.current) {
                map.current.coords = [size / 2, size / 2, 0.9 * size / 2].join(', ');
            }

            if (links.current) {
                links.current.style.right = `${(center - width / 2) * (1 - transition)}px`;
            }
        };

        window.addEventListener('scroll', setPositions);
        window.addEventListener('resize', setPositions);
        setPositions();

        return () => {
            window.removeEventListener('scroll', setPositions);
            window.removeEventListener('resize', setPositions);
        };
    }, []);

    return (
        <div className="header">
            <div className="mask"></div>
            <div className="header-links" ref={links}>
                <div className="header-link"><Link to="/resume">RESUME</Link></div>
                <div className="header-link"><Link to="/software">SOFTWARE</Link></div>
                <div className="header-link"><Link to="/projects">PROJECTS</Link></div>
                <div className="header-link"><Link to="/tutoring">TUTORING</Link></div>
            </div>
            <div className="logo" ref={logoDiv}>
                <Link to="/">
                    <img ref={logo} src="/assets/logo/logo_grey.png" alt="MDM" useMap="#logomap" />
                    <map name="logomap">
                        <area ref={map} className="logomap" shape="circle" coords="100,100,100" />
                    </map>
                </Link>
            </div>
            <div className="buffer"></div>
        </div>
    );
}

export default Header;
