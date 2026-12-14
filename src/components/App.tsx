import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Base from './Base';
import ErrorPage from './ErrorPage';
import Home from './Home';
import About from './About';
import Resume from './Resume';
import CV from './CV';
import Projects from './Projects';

import WebsitePost from '../projects/WebsitePost';
import DataScience from '../projects/DataScience';
import PingHeroku from '../projects/PingHeroku';
import Imposter from '../projects/Imposter';

function ScrollToPage() {
    const location = useLocation();

    useEffect(() => {
        const y = location.pathname === '/' ? 0 : 206;
        window.scrollTo(0, y);
    }, [location.pathname]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToPage />
            <Routes>
                <Route path="/" element={<Base />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="resume" element={<Resume />} />
                    <Route path="cv" element={<CV />} />
                    <Route path="projects" element={<Projects />} />
                </Route>
                <Route path="/project/">
                    <Route path="heroku" element={<PingHeroku />} />
                    <Route path="imposter" element={<Imposter />} />
                    <Route path="website" element={<WebsitePost />} />
                    <Route path="data-science" element={<DataScience />} />
                </Route>
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
