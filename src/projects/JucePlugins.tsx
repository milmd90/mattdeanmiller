export default function JucePlugins() {
    return (
        <main className='project'>
            <h2>Juce Plugins</h2>
            <div className='project-grid'>
                <div className='grid-4'>
                    <img className='center' src='/assets/limiter.png' alt='limiter'/>
                </div>
                <div className='grid-8'>
                    <p>
                        I have created my first audio plugin using the Juce framework!
                        Juce is an open source tool that aet's you quickly build audio 
                        processing plugins using C++.
                        These plugins can be exported in multiple different file types 
                        that are compatible with major Digital Audio Workspaces (DAWS).
                    </p>
                    <p>
                        Juce provides several thorough documentation as well as 
                        <a href='https://juce.com/learn/tutorials/'> tutorials </a> 
                        and a free course. 
                    </p>
                    <p>
                        <a href='https://github.com/milmd90/juce-gain-plugin'> here </a> 
                        <a href='https://github.com/milmd90/juce-limiter-plugin'> here </a> 
                    </p>
                </div>
            </div>
        </main>
    );
}

