import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import '../public/sass/main.scss'

import Base from './components/Base';
import Projects from './pages/projects/Projects';
import About from './pages/About';
import CV from './pages/CV';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import Resume from './pages/Resume';

import WebsitePost from './projects/WebsitePost';
import DataScience from './projects/DataScience';
import PingHeroku from './projects/PingHeroku';
import Imposter from './projects/Imposter';
import Tutoring from './pages/Tutoring';
import CreatureFeatures from './projects/CreatureFeatures';
import Bootcamp from './projects/Bootcamp';
import Design from './projects/Design';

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
                <Route path='/' element={<Base />}>
                    <Route index element={<Home />} />
                    <Route path='about' element={<About />} />
                    <Route path='resume' element={<Resume />} />
                    <Route path='cv' element={<CV />} />
                    <Route path='projects' element={<Projects />} />
                    <Route path='tutoring' element={<Tutoring />} />
                </Route>
                <Route path='/project/'>
                    <Route path='heroku' element={<PingHeroku />} />
                    <Route path='imposter' element={<Imposter />} />
                    <Route path='website' element={<WebsitePost />} />
                    <Route path='data-science' element={<DataScience />} />
                    <Route path='bootcamp' element={<Bootcamp />} />
                    <Route path='creature-features' element={<CreatureFeatures />} />
                    <Route path='design' element={<Design />} />
                </Route>
                <Route path='*' element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
