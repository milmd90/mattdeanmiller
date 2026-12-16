import './projects.scss';

import Panel from '../../components/panel/Panel';

function Projects() {
    return (
        <div id='projects' className='page'>
            <div className='center column'>
                <h2>Projects</h2>
                <div className='panels'> 
                    <Panel
                        header='Data Science Presentation'
                        panelImage='/images/screenshots/tabulator.png'
                        handleClick={() => window.location.href = '/project/data-science'}
                    />
                    <Panel
                        header='Imposter'
                        panelImage='/images/screenshots/scale.png'
                        handleClick={() => window.location.href = '/project/imposter'}
                    />
                    <Panel
                        header='Ping Heroku'
                        panelImage='/images/screenshots/tabulator.png'
                        handleClick={() => window.location.href = '/project/heroku'}
                    />
                    <Panel
                        header='Website'
                        panelImage='/images/screenshots/scale.png'
                        handleClick={() => window.location.href = '/project/website'}
                    />
                    <Panel
                        header='Bootcamp'
                        panelImage='/images/screenshots/tabulator.png'
                        handleClick={() => window.location.href = '/project/bootcamp'}
                    />
                    <Panel
                        header='Creature Features'
                        panelImage='/images/screenshots/scale.png'
                        handleClick={() => window.location.href = '/project/creature-features'}
                    />
                    <Panel
                        header='Design'
                        panelImage='/images/screenshots/scale.png'
                        handleClick={() => window.location.href = '/project/design'}
                    />
                </div>
            </div>
        </div>
    );
}

export default Projects;
