export default function JucePlugins() {
  return (
    <main className='project'>
      <h2>Juce Limiter Plugin</h2>
      <div className='project-content'>
        <section>
          <h3 className='section-header'>Overview</h3>
          <div className='section-content'>
            <div className='project-grid'>
              <div className='grid-8'>
                <p>
                  I created an audio limiter plugin using the Juce framework.
                  This plugin can be used by digital audio workstations to 
                  attenuate audio levels. 
                  The plugin has simple controls for stereo input levels, threshold, 
                  ceiling, and release which can be used to limit the dynamic range of 
                  of any digital audio signal. 
                </p>
                <p>
                </p>
                <p>
                  <a
                    className='text-link'
                    href='https://github.com/milmd90/juce-limiter-plugin'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    View the limiter plugin
                  </a>
                </p>
              </div>
              <div className='grid-4'>
                <a
                  href='https://github.com/milmd90/juce-limiter-plugin'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <img
                    className='center'
                    src='/assets/limiter.png'
                    alt='limiter'
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h3 className='section-header'>JUCE Framework</h3>
          <div className='section-content'>
            <p>
              JUCE is an open-source framework for building audio 
              applications and effects in C++. 
              Juce plugins can be exported in formats
              supported by major digital audio workstations (DAWs).
              JUCE provides thorough documentation, tutorials, and even a
              free course!
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
