export default function BetterEveryTime() {
    return (
        <main className='project'>
            <h2>Better Every Time</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <div className='project-grid'>
                            <div className='grid-8'>
                                <p>
                                    I have created a website for guitarists and other musicians to practice and learn music theory.
                                </p>
                                <p>
                                    The website includes pages for generating tabs, visualizing scales, and music theory lessons.
                                </p>
                                <p>
                                    <a 
                                        className='text-link'
                                        href='https://www.bettereverytime.net' 
                                        target='_blank' 
                                        rel='noopener noreferrer'>
                                        Visit Better Every Time
                                    </a>
                                </p>
                            </div>
                            <div className='grid-4'>
                                <a href='https://www.bettereverytime.net' target='_blank' rel='noopener noreferrer'>
                                    <img
                                        className='center'
                                        src='/assets/tabulator.png'
                                        alt='tabulator'
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                <section>
                    <h3 className='section-header'>Development</h3>
                    <div className='section-content'></div>
                </section>
            </div>
        </main>
    );
}
