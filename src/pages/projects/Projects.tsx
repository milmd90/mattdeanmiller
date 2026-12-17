import './projects.scss'

export default function Projects() {
    return (
        <div id='projects'>
            <h2>Portfolio</h2>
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

interface PanelProps {
  panelImage?: string;
  circle?: boolean;
  header?: string
  description?: string;
  handleClick: () => void;
}

function Panel(props: PanelProps) {
  const panelImage = props.panelImage || '';
  const circularClass = props.circle ? 'circle' : '';
  const header = props.header || 'Panel Title';
  const description = props.description || '';
  
  return (
    <div className='panel' onClick={props.handleClick}>
      <div className={`panel-content ${circularClass}`}>
        <div>
          <img src={panelImage}/>
        </div>
      </div>
      <div className='panel-header'>
        <h4>{header}</h4>
      </div>
      <div className='panel-description'>
        <p>{description}</p>
      </div>
    </div>
  )
}

