function Home() {
    return (
        <div className='page'>
            <img
                className='headshot'
                src='/assets/headshot.jpg'
                alt='Matt Dean Miller'
            />
            <h2>Hello!</h2>
            <p className='center'>
                My name is Matt Dean Miller. <br />
                I am a Full Stack Web Developer and Tutor living in Los Angeles, California. <br />
                This site primarily serves as a portfolio of my work.<br />
                Feel free to view the source code for this site my other peojects on
                <a className='show-link' target='_blank' rel='noopener noreferrer'
                    href='https://github.com/milmd90/'> GitHub</a>.
            </p>
        </div>
    );
}

export default Home;
