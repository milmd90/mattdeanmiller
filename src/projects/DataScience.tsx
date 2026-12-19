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
                                    I gave a presentation on the Kings County Housing dataset in the Machine Learning course at SMU.
                                </p>
                                <p>
                                    My presentation slides are available for download
                                    &nbsp;<a
                                        className='show-link'
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        href='https://docs.google.com/presentation/d/1lFIURr08p5ZD-eYwxQV9PucNBUPcbnumWUzTyE_TtO8/edit?usp=sharing'
                                    >here</a>.
                                </p>
                                <p>
                                    I used the Jupyter Notebook, scikit-learn, and Python to present these ideas.
                                </p>
                            </div>
                            <div className='grid-4'>
                                <img
                                    className='center'
                                    src='/assets/learningfromdata.jpg'
                                    alt='Learning from data'
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
