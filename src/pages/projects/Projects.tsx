import './projects.scss';

import { useMemo, useState } from 'react';
import Panel from '../../components/panel/Panel';

type Language = 'js-ts' | 'python' | 'cpp';
type ProjectType = 'website' | 'plugin' | 'blog' | 'kaggle';
type SortMode = 'favorites' | 'recent';

interface PortfolioProject {
  title: string;
  image: string;
  href: string;
  language: Language;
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
    title: 'Juce Audio Plugins',
    image: '/assets/limiter.png',
    href: '/project/juce-plugins',
    language: 'cpp',
    type: 'plugin',
    favorite: 3,
    updatedAt: '2026-12-19',
  },
  {
    title: 'Infinite Scroll Blog Post',
    image:
      'https://www.ordermygear.com/wp-content/uploads/2021/10/OMG-Engineering-Greenfield-Blog-Images-pagination.png',
    href: '/project/infinite-scroll',
    language: 'js-ts',
    type: 'blog',
    favorite: 4,
    updatedAt: '2026-12-19',
  },
  {
    title: 'Machine Learning Presentation',
    image:
      'https://www.kaggle.com/static/images/kaggle-wordmark-gradient-square.png',
    href: '/project/data-science',
    language: 'python',
    type: 'kaggle',
    favorite: 5,
    updatedAt: '2026-12-16',
  },
  {
    title: 'Creating This Website',
    image: '/assets/website.png',
    href: '/project/website',
    language: 'js-ts',
    type: 'website',
    favorite: 2,
    updatedAt: '2026-12-16',
  },
];

const languageLabels: Record<Language, string> = {
  'js-ts': 'JavaScript / TypeScript',
  python: 'Python',
  cpp: 'C++',
};

const typeLabels: Record<ProjectType, string> = {
  website: 'Website',
  plugin: 'Plugin',
  blog: 'Blog',
  kaggle: 'Kaggle',
};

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
      <section className='portfolio-toolbar' aria-label='Portfolio controls'>
        <div className='portfolio-controls'>
          <label className='portfolio-control'>
            <span>Language</span>
            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as Language | 'all')
              }
            >
              <option value='all'>All languages</option>
              {Object.entries(languageLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className='portfolio-control'>
            <span>Type</span>
            <select
              value={projectType}
              onChange={(event) =>
                setProjectType(event.target.value as ProjectType | 'all')
              }
            >
              <option value='all'>All types</option>
              {Object.entries(typeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className='portfolio-control'>
            <span>Sort by</span>
            <select
              value={sortMode}
              onChange={(event) => setSortMode(event.target.value as SortMode)}
            >
              <option value='favorites'>Favorites</option>
              <option value='recent'>Most recent</option>
            </select>
          </label>
          <button
            className='toolbar-reset'
            type='button'
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>
        <p className='portfolio-result-count' aria-live='polite'>
          Showing {visibleProjects.length}{' '}
          {visibleProjects.length === 1 ? 'project' : 'projects'}
        </p>
      </section>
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
