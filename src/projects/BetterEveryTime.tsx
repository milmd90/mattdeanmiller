export default function BetterEveryTime() {
    return (
        <main className='project'>
            <h2>Better Every Time</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'><div className='project-grid'>
                            <div className='grid-8'>
                            <p>
                                I have created a website with tools and lessons for guitarists.
                                There are three main pages: the Tabulator, Scales and Arpeggios, and Music Theory Lessons.
                                The Tabulator is a way for guitarusts to explore different ways to translate chords into tabs.
                                Next, the Scales and Arpeggios page allows guitarists to visualize scales all over the fretboard.
                                Finally, the music theory page gives a thorough explanation for all the fundamental theory!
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
                    <p>

                    </p>
                </section>
            </div>
        </main>
    );
}
