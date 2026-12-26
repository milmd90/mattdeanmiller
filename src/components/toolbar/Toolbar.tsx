import './toolbar.scss';

export type Language = 'js-ts' | 'python' | 'cpp';
export type ProjectType = 'website' | 'plugin' | 'blog' | 'kaggle';
export type SortMode = 'favorites' | 'recent';

interface ToolbarProps {
  language: Language | 'all';
  projectType: ProjectType | 'all';
  sortMode: SortMode;
  projectCount: number;
  onLanguageChange: (language: Language | 'all') => void;
  onProjectTypeChange: (projectType: ProjectType | 'all') => void;
  onSortModeChange: (sortMode: SortMode) => void;
  onReset: () => void;
}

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

export default function Toolbar({
  language,
  projectType,
  sortMode,
  projectCount,
  onLanguageChange,
  onProjectTypeChange,
  onSortModeChange,
  onReset,
}: ToolbarProps) {
  return (
    <section className='portfolio-toolbar' aria-label='Portfolio controls'>
      <div className='portfolio-controls'>
        <label className='portfolio-control'>
          <span>Language</span>
          <select
            value={language}
            onChange={(event) =>
              onLanguageChange(event.target.value as Language | 'all')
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
              onProjectTypeChange(event.target.value as ProjectType | 'all')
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
            onChange={(event) =>
              onSortModeChange(event.target.value as SortMode)
            }
          >
            <option value='favorites'>Favorites</option>
            <option value='recent'>Most recent</option>
          </select>
        </label>
        <button className='toolbar-reset' type='button' onClick={onReset}>
          Reset
        </button>
      </div>
      <p className='portfolio-result-count' aria-live='polite'>
        Showing {projectCount} {projectCount === 1 ? 'project' : 'projects'}
      </p>
    </section>
  );
}
