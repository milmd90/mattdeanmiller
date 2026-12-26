import Footer from '../components/footer/Footer';

function Home() {
    return (
        <div id='home'>
            <img
                className='headshot'
                src='/assets/headshot.jpg'
                alt='Matt Dean Miller'
            />
            <h2>Hello!</h2>
            <p className='center'>
                My name is Matthew Miller. <br />
                I am a Full Stack Web Developer and Tutor living in Los Angeles, California. <br />
                This site serves as a portfolio of my work and provides details about my tutoring services.<br />
                Source code for this website and other projects is available on my&nbsp;
                <a 
                    className='text-link'
                    target='_blank' 
                    rel='noopener noreferrer'
                    href='https://github.com/milmd90/'>
                    GitHub
                </a>.
            </p>
            <Footer />
        </div>
    );
}

export default Home;
