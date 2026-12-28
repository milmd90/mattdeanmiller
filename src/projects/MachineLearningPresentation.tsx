export default function DataScience() {
  return (
    <main className='project'>
      <h2>Machine Learning Presentation</h2>
      <div className='project-content'>
        <section>
          <h3 className='section-header'>Overview</h3>
          <div className='section-content'>
            <div className='project-grid'>
              <div className='grid-8'>
                <p>
                  I gave a presentation to the OrderMyGear engineering team introducing fundamental concepts in Machine Learning.
                </p>
                <p>
                  <a
                    className='text-link'
                    target='_blank'
                    rel='noopener noreferrer'
                    href='https://milmd90.github.io/machine-learning-presentation/'
                  >
                    View the presentation
                  </a>
                </p>
              </div>
              <div className='grid-4'>
                <img
                  className='center'
                  src='/assets/learningfromdata.jpg'
                  alt='Learning from Data'
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
