import './resume-cv.scss';

import Panel from '../../components/panel/Panel';

export default function ResumeCV() {
  return (
    <div id='resume-cv'>
      <h2>Resume & CV</h2>
      <div className='panels'>
        <Panel
          header='Resume'
          description='Click here to view my resume'
          handleClick={() => (window.location.href = '/resume')}
        />
        <Panel
          header='CV'
          description='Click here to view my curriculum vitae'
          handleClick={() => (window.location.href = '/cv')}
        />
      </div>
    </div>
  );
}
