import './projects.scss';

import { useMemo, useState } from 'react';
import Panel from '../../components/panel/Panel';
import Toolbar, {
  type Language,
  type ProjectType,
  type SortMode,
} from '../../components/toolbar/Toolbar';

interface PortfolioProject {
  title: string;
  image: string;
  href: string;
  language?: Language;
  type: ProjectType;
  favorite: number;
  updatedAt: string;
}

const portfolioProjects: PortfolioProject[] = [
  {
    title: 'Better Every Time',
    image: '/assets/tabulator.png',
    href: '/project/bettereverytime',
    language: 'js-ts',
    type: 'website',
    favorite: 1,
    updatedAt: '2026-12-20',
  },
  {
    title: 'Juce Limiter Plugin',
    image: '/assets/limiter.png',
    href: '/project/juce-plugins',
    language: 'cpp',
    type: 'plugin',
    favorite: 4,
    updatedAt: '2022-09-22',
  },
  {
    title: 'Infinite Scroll Blog Post',
    image:
      'https://www.ordermygear.com/wp-content/uploads/2021/10/OMG-Engineering-Greenfield-Blog-Images-pagination.png',
    href: '/project/infinite-scroll',
    language: 'js-ts',
    type: 'article',
    favorite: 5,
    updatedAt: '2021-01-25',
  },
  // {
  //   title: 'Kaggle Project',
  //   image:
  //     'https://www.kaggle.com/static/images/kaggle-wordmark-gradient-square.png',
  //   href: '/project/kaggle-project',
  //   language: 'python',
  //   type: 'kaggle',
  //   favorite: 3,
  //   updatedAt: '2018-02-06',
  // },
  {
    title: 'Machine Learning Presentation',
    image: '/assets/learningfromdata.jpg',
    href: '/project/machine-learning-presentation',
    type: 'article',
    favorite: 6,
    updatedAt: '2017-12-16',
  },
  {
    title: 'Creating This Website',
    image: '/assets/website.png',
    href: '/project/website',
    language: 'js-ts',
    type: 'website',
    favorite: 2,
    updatedAt: '2017-02-02',
  },
];

export default function Projects() {
  const [language, setLanguage] = useState<Language | 'all'>('all');
  const [projectType, setProjectType] = useState<ProjectType | 'all'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('favorites');

  const visibleProjects = useMemo(() => {
    return portfolioProjects
      .filter((project) => language === 'all' || project.language === language)
      .filter(
        (project) => projectType === 'all' || project.type === projectType,
      )
      .sort((first, second) => {
        if (sortMode === 'favorites' && first.favorite !== second.favorite) {
          return Number(first.favorite) - Number(second.favorite);
        }

        return second.updatedAt.localeCompare(first.updatedAt);
      });
  }, [language, projectType, sortMode]);

  const resetFilters = () => {
    setLanguage('all');
    setProjectType('all');
    setSortMode('favorites');
  };

  return (
    <div id='projects'>
      <h2>Portfolio</h2>
      <Toolbar
        language={language}
        projectType={projectType}
        sortMode={sortMode}
        onLanguageChange={setLanguage}
        onProjectTypeChange={setProjectType}
        onSortModeChange={setSortMode}
        onReset={resetFilters}
      />
      <div className='panels'>
        {visibleProjects.map((project) => (
          <Panel
            key={project.href}
            header={project.title}
            panelImage={project.image}
            handleClick={() => (window.location.href = project.href)}
          />
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <p className='portfolio-empty'>No projects match these filters.</p>
      )}
    </div>
  );
}
