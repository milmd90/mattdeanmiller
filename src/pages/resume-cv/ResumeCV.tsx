import './resume-cv.scss';

import Panel from '../../components/panel/Panel';

export default function ResumeCV() {
  return (
    <div id='resume-cv'>
      <h2>Resume & CV</h2>
      {/* <img
        className='headshot'
        src='/assets/headshot.jpg'
        alt='Matt Dean Miller'
      /> */}
      <p>
        My name is Matthew Miller and I am a Full Stack Web Developer. <br/>
        While I am proficient in a wide range of 
      </p>
      <div className='panels'> 
        <Panel
          header='Resume'
          description='Click here to view my resume'
          handleClick={() => window.location.href = '/resume'}
        />
        <Panel
          header='CV'
          description='Click here to view my curriculum vitae'
          handleClick={() => window.location.href = '/cv'}
        />
      </div>
    </div>
  );
}
