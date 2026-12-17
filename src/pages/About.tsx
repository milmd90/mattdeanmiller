import Panel from '../components/panel/Panel';

function About() {
  return (
    <div id='about' className='page'>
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

export default About;
