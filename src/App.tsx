import { BrowserRouter, Routes, Route } from 'react-router-dom';

import '../public/sass/main.scss';

import Base from './components/Base';

import ResumeCV from './pages/resume-cv/ResumeCV';
import CV from './pages/cv/CV';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import Projects from './pages/projects/Projects';
import Resume from './pages/resume/Resume';
import Tutoring from './pages/tutoring/Tutoring';

import BetterEveryTime from './projects/BetterEveryTime';
import InfiniteScrollPost from './projects/InfiniteScrollPost';
import JucePlugins from './projects/JucePlugins';
import KaggleProject from './projects/KaggleProject';
import MachineLearningPresentation from './projects/MachineLearningPresentation';
import Website from './projects/Website';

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
            <Route path='juce-plugins' element={<JucePlugins />} />
            <Route path='infinite-scroll' element={<InfiniteScrollPost />} />
            <Route path='machine-learning-presentation' element={<MachineLearningPresentation />} />
            <Route path='kaggle-project' element={<KaggleProject />} />
            <Route path='website' element={<Website />} />
          </Route>
        </Route>
        <Route path='*' element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
