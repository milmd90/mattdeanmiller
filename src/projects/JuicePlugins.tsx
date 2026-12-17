function Bootcamp() {
    return (
        <div className='project'>
            <div className='project-header'>
                <div className='project-title'>Juice Plugins</div>
            </div>
            <div className='grid-wrapper div-nest'>
                <div className='grid-4'>
                    <img className='center' src='/assets/smu/smulogo.png' alt='smu'/>
                </div>
                <div className='grid-8'>
                    <p>
                        I just got accepted as an instructor for the Full Stack coding bootcamp at SMU!
                    </p>
                    <p>
                        The course is 6 months long and covers: HTML5, CSS3, JavaScript, jQuery, Node.js,
                        Java, Express.js, React.js, Database Theory, Bookshelf.js, MongoDB, MySQL,
                        Command Line, Git, and more!
                    </p>
                    <p>
                        To learn more about this opportunity, check out the
                        bootcamp website
                        <a className='show-link' target='_blank'
                            href='https://codingbootcamp.smu.edu/'> here</a>.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Bootcamp;
