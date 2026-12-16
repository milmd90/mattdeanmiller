import Panel from '../components/panel/Panel';

function About() {
  return (
    <div id='about' className='page'>
      <div className='center column'>
        <h2>About</h2>
        <h3>This is where im going to tell you about myself</h3>
        <img
          className='center about-photo'
          src='/assets/headshot.jpg'
          alt='Matthew Miller'
        />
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
    </div>
  );
}

export default About;
