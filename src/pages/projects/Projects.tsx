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
                    panelImage='/assets/limiter.png'
                    handleClick={() => window.location.href = '/project/juce-plugins'}
                />
                <Panel
                    header='Infinite Scroll Blog Post'
                    panelImage='https://www.ordermygear.com/wp-content/uploads/2021/10/OMG-Engineering-Greenfield-Blog-Images-pagination.png'
                    handleClick={() => window.location.href = '/project/infinite-scroll'}
                />
                <Panel
                    header='Machine Learning Presentation'
                    panelImage='https://www.kaggle.com/static/images/kaggle-wordmark-gradient-square.png'
                    handleClick={() => window.location.href = '/project/data-science'}
                />
                <Panel
                    header='Creating This Website'
                    panelImage='/assets/website.png'
                    handleClick={() => window.location.href = '/project/website'}
                />
            </div>
        </div>
    );
}

