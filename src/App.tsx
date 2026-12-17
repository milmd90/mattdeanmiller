import { BrowserRouter, Routes, Route } from 'react-router-dom';

import '../public/sass/main.scss'

import Base from './components/Base';

import ResumeCV from './pages/resume-cv/ResumeCV';
import CV from './pages/cv/CV';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import Projects from './pages/projects/Projects';
import Resume from './pages/resume/Resume';
import Tutoring from './pages/tutoring/Tutoring';

import Website from './projects/Website';
import DataScience from './projects/DataScience';
import JuicePlugins from './projects/JuicePlugins';
import InfiniteScrollPost from './projects/InfiniteScrollPost';
import BetterEveryTime from './projects/BetterEveryTime';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Base />}>
                    <Route index element={<Home />} />
                    <Route path='about' element={<ResumeCV />} />
                    <Route path='resume' element={<Resume />} />
                    <Route path='cv' element={<CV />} />
                    <Route path='projects' element={<Projects />} />
                    <Route path='tutoring' element={<Tutoring />} />
                    <Route path='project/'>
                      <Route path='bettereverytime' element={<BetterEveryTime />} />
                      <Route path='juice-plugins' element={<JuicePlugins />} />
                      <Route path='infinite-scroll' element={<InfiniteScrollPost />} />
                      <Route path='data-science' element={<DataScience />} />
                      <Route path='website' element={<Website />} />
                    </Route>
                </Route>
                <Route path='*' element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
