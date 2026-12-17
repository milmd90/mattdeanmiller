import './projects.scss';

import Panel from '../../components/panel/Panel';

function Projects() {
    return (
        <div id='projects' className='page'>
            <h2>Projects</h2>
            <div className='panels'> 
                <Panel
                    header='Better Every Time'
                    panelImage='/images/screenshots/scale.png'
                    handleClick={() => window.location.href = 'http://www.bettereverytime.net'}
                />
                <Panel
                    header='JUICE Audio Plugins'
                    panelImage='/images/screenshots/scale.png'
                    handleClick={() => window.location.href = '/project/juice-plugins'}
                />
                <Panel
                    header='Infinite Scroll and Intersection Observer API'
                    panelImage='/images/screenshots/tabulator.png'
                    handleClick={() => window.location.href = '/project/infinite-scroll'}
                />
                <Panel
                    header='Data Science Presentation'
                    panelImage='/images/screenshots/tabulator.png'
                    handleClick={() => window.location.href = '/project/data-science'}
                />
                <Panel
                    header='Building This Website'
                    panelImage='/images/screenshots/scale.png'
                    handleClick={() => window.location.href = '/project/website'}
                />
            </div>
        </div>
    );
}

export default Projects;
