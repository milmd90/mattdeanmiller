export default function About() {
  return (
    <div id='about'>
      <h2>About</h2>
      {/* <img
        className='headshot'
        src='/assets/headshot.jpg'
        alt='Matt Dean Miller'
      /> */}
      <h3>
        My name is Matthew Miller and I am a Full Stack Web Developer. 
      </h3>
      <div className='panels'> 
        <Panel
          header='Resume'
          panelImage='/images/screenshots/tabulator.png'
          handleClick={() => window.location.href = '/resume'}
        />
        <Panel
          header='CV'
          panelImage='/images/screenshots/scale.png'
          handleClick={() => window.location.href = '/cv'}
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
