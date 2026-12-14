import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Base from './Base';
import ErrorPage from './ErrorPage';
import Home from './Home';
import Resume from './Resume';
import Software from './Software';
import DataScience from './DataScience';
import Personal from './Personal';
import Projects from './Projects';

import WebsitePost from '../posts/WebsitePost';
import Presentation from '../posts/Presentation';
import PingHeroku from '../posts/PingHeroku';
import Imposter from '../posts/Imposter';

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
                    <Route path="resume" element={<Resume />} />
                    <Route path="software" element={<Software />} />
                    <Route path="datascience" element={<DataScience />} />
                    <Route path="personal" element={<Personal />} />
                    <Route path="projects" element={<Projects />} />
                </Route>
                <Route path="/posts/pingheroku" element={<PingHeroku />} />
                <Route path="/posts/imposter" element={<Imposter />} />
                <Route path="/posts/website" element={<WebsitePost />} />
                <Route path="/posts/presentation" element={<Presentation />} />
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
