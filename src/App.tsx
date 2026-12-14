import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import '../public/sass/main.scss'

import Base from './components/Base';
import ErrorPage from './pages/ErrorPage';
import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import CV from './pages/CV';
import Projects from './pages/Projects';

import WebsitePost from './projects/WebsitePost';
import DataScience from './projects/DataScience';
import PingHeroku from './projects/PingHeroku';
import Imposter from './projects/Imposter';
import Tutoring from './pages/Tutoring';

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
                    <Route path="tutoring" element={<Tutoring />} />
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
