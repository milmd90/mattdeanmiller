function BetterEveryTime() {
    return (
        <div className='project'>
            <h2>Better Every Time</h2>
            <div className='grid-wrapper div-nest'>
                <div className='grid-8'>
                    <p>
                        I have created a website for guitarists and other musicians to practice and learn music theory.
                    </p>
                    <p>
                        The website includes pages for generating tabs, visualizing scales, and music theory lessons.
                    </p>
                    <p>
                        To visit the website, please click 
                        <a href='http://www.bettereverytime.net'>here</a>.
                    </p>
                </div>
                <div className='grid-4'>
                    <img
                        className='center'
                        src='/assets/tabulator.png'
                        alt='tabulator'
                    />
                </div>
            </div>
        </div>
    );
}

export default BetterEveryTime;
