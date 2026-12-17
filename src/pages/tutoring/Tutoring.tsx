import './tutoring.scss';

function Tutoring() {
    return (
        <div>
            <h2>Private Tutoring</h2>
            <div className='tutoring'>
                <p>
                    I'm an experienced educator with years of experience teaching students of all ages 
                    and skill levels. Whether you're struggling with a particular subject, preparing 
                    for an exam, developing a new skill, or simply pursuing a personal interest, 
                    I offer personalized instruction tailored to your individual goals and learning style.
                </p>
                <p className='tutoring-section-title'>Subjects Offered</p>
                <ul className='tutoring-list subjects-list'>
                    <li>SAT Prep: Test taking strategies, guided lessons, and math, reading, and writing exercises</li>
                    <li>Mathematics: Arithmetic, algebra, geometry, trigonometry, probability, calculus, and advanced mathematics.</li>
                    <li>Physics: Mechanics, electricity and magnetism, waves, and fundamental principles.</li>
                    <li>Software & Programming: Computer science, coding fundamentals, software development, and problem-solving.</li>
                    <li>Guitar: Beginner to advanced techniques, music theory, CAGED System, ear training, etc.</li>
                    <li>Music Theory: Reading music, rhythm, intervals, scales, chords, progressions, and more.</li>
                </ul>
                <p className='tutoring-section-title'>What You Can Expect</p>
                <ul className='tutoring-list expectations-list'>
                    <li>Patient, engaging, one-on-one instruction</li>
                    <li>Convenient in person or online instruction</li>
                    <li>An emphasis on genuine understanding rather than memorization</li>
                    <li>Personalized lessons at your own pace</li>
                </ul>
                <p>
                    From elementary school students to college students and lifelong learners, all experience levels are welcome.
                </p>
                <p>
                    Learning doesn't have to be intimidating. With the right guidance, even the most complex subjects can become intuitive, engaging, and rewarding.
                </p>
                <p>
                    Contact me today at <a className='tutoring-contact' href='mailto:milmd90@gmail.com'>milmd90@gmail.com</a> to discuss your goals, rates, and availability!
                </p>
            </div>
        </div>
    );
}

export default Tutoring;
