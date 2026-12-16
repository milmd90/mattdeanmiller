import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import '../public/sass/main.scss'

import Base from './components/Base';

import About from './pages/About';
import CV from './pages/CV';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import Projects from './pages/projects/Projects';
import Resume from './pages/resume/Resume';
import Tutoring from './pages/Tutoring';

import Website from './projects/Website';
import DataScience from './projects/DataScience';
import JuicePlugins from './projects/JuicePlugins';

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
            {/* <ScrollToPage /> */}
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
                    <Route path='juice-plugins' element={<JuicePlugins />} />
                    <Route path='data-science' element={<DataScience />} />
                    <Route path='website' element={<Website />} />
                </Route>
                <Route path='*' element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
