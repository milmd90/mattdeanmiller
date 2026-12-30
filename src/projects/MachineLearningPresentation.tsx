export default function DataScience() {
  return (
    <main className='project'>
      <h2>Machine Learning Presentation</h2>
      <div className='project-content'>
        <section>
          <h3 className='section-header'>Overview</h3>
          <div className='section-content'>
            <p>
              After completing the Caltech online course, Learning from Data,
              I gave a presentation to the OrderMyGear engineering team introducing 
              fundamental concepts in Machine Learning.
              The original presenation, was simply a slide show consisting of a few 
              visuals to facilitate my explaination of the concepts.
              I have since converted the slides into a short post that discusses the 
              concepts covered in the original presentation.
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
        </section>
        <section>
          <h3 className='section-header'>CalTech Online Course</h3>
          <div className='section-content'>
            <div className='project-grid'>
              <div className='grid-9'>
                <p>
                  The content from my presentation (including some graphics)
                  comes from "Learning From Data" the CalTech online course 
                  and associated textbook.
                  I highly recommend both the class and book for anyone interested
                  in exploring the fields of Data Science and Machine Learning.
                </p>
              </div>
              <div className='grid-3'>
                <a
                  href='https://work.caltech.edu/telecourse'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <img
                    className='center'
                    src='/assets/learningfromdata.jpg'
                    alt='Learning from Data'
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
