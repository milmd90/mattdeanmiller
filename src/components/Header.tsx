import React, { Component, createRef } from 'react';
import { Link } from 'react-router-dom';

class Header extends Component {
    private logoDiv = createRef<HTMLDivElement>();
    private logo = createRef<HTMLImageElement>();
    private links = createRef<HTMLDivElement>();
    private map = createRef<HTMLAreaElement>();
    private scroll = 0;
    private center = window.innerWidth / 2;

    private readonly scrollMax = 150;
    private readonly logoMax = 200;
    private readonly logoMin = 80;
    private readonly width = 600;

    componentDidMount() {
        document.addEventListener('scroll', this.handleScroll);
        window.addEventListener('resize', this.handleResize);
        this.setPositions();
    }

    componentWillUnmount() {
        document.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
    }

    private handleScroll = () => {
        this.scroll = window.scrollY;
        this.setPositions();
    };

    private handleResize = () => {
        this.center = window.innerWidth / 2;
        this.setPositions();
    };

    private setPositions() {
        const transition = Math.min(this.scroll / this.scrollMax, 1);

        if (this.logoDiv.current) {
            this.logoDiv.current.style.top = `${80 * (1 - transition)}px`;
            this.logoDiv.current.style.left = `${(this.center - this.logoMax / 2) * (1 - transition)}px`;
            this.logoDiv.current.style.margin = '0';
        }

        const size = this.logoMax - ((this.logoMax - this.logoMin) * transition);
        if (this.logo.current) {
            this.logo.current.style.width = `${size}px`;
            this.logo.current.style.height = `${size}px`;
        }

        if (this.map.current) {
            const mapData = [size / 2, size / 2, 0.9 * size / 2];
            this.map.current.coords = mapData.join(', ');
        }

        if (this.links.current) {
            this.links.current.style.right = `${(this.center - this.width / 2) * (1 - transition)}px`;
        }
    }

    render() {
        return (
            <div className="header">
                <div className="mask"></div>
                <div className="header-links" ref={this.links}>
                    <div className="header-link"><Link to="/resume">RESUME</Link></div>
                    <div className="header-link"><Link to="/software">SOFTWARE</Link></div>
                    <div className="header-link"><Link to="/projects">PROJECTS</Link></div>
                    <div className="header-link"><Link to="/tutoring">TUTORING</Link></div>
                </div>
                <div className="logo" ref={this.logoDiv}>
                    <Link to="/">
                        <img ref={this.logo} src="/assets/logo/logo_grey.png" alt="MDM" useMap="#logomap" />
                        <map name="logomap">
                            <area ref={this.map} className="logomap" shape="circle" coords="100,100,100" />
                        </map>
                    </Link>
                </div>
                <div className="buffer"></div>
            </div>
        );
    }
};

export default Header;
