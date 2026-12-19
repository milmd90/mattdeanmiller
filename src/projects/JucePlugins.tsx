export default function JucePlugins() {
    return (
        <main className='project'>
            <h2>Juce Plugins</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <div className='project-grid'>
                            <div className='grid-8'>
                                <p>
                                    I created my first audio plugins with the JUCE framework, an open-source toolkit for building
                                    audio applications and effects in C++. Juce plugins can be exported in formats supported by major
                                    digital audio workstations (DAWs).
                                </p>
                                <p>
                                    JUCE provides thorough documentation, tutorials, and even a free course!
                                    Using the provided documentation, I first created the simplest plugin I could imagaine:
                                    a simple gain knob. After I had a working gain plugin, 
                                </p>
                                <p>
                                    <a 
                                        className='text-link'
                                        href='https://github.com/milmd90/juce-limiter-plugin' 
                                        target='_blank' rel='noopener noreferrer'>
                                        View the limiter plugin
                                    </a>
                                </p>
                            </div>
                            <div className='grid-4'>
                                <a 
                                    href='https://github.com/milmd90/juce-limiter-plugin' 
                                    target='_blank' rel='noopener noreferrer'>
                                    <img className='center' src='/assets/limiter.png' alt='limiter'/>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

