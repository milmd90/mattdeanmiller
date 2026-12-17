import './projects.scss'

import Panel from '../../components/panel/Panel'

export default function Projects() {
    return (
        <div id='projects'>
            <h2>Portfolio</h2>
            <div className='panels'> 
                <Panel
                    header='Better Every Time'
                    panelImage='/assets/tabulator.png'
                    handleClick={() => window.location.href = '/project/bettereverytime'}
                />
                <Panel
                    header='Juce Audio Plugins'
                    panelImage='/images/screenshots/scale.png'
                    handleClick={() => window.location.href = '/project/juce-plugins'}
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

