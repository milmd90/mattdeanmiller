import './tutoring.scss';

function Tutoring() {
    return (
        <div>
            <h2>Private Tutoring</h2>
            <div className='tutoring'>
                <p>
                    Hello! I am a professional educator with years of experience teaching students of all ages 
                    and skill levels across many subjects. Whether you're struggling with a particular subject, preparing 
                    for an exam, or simply pursuing a personal interest, I offer personalized instruction 
                    tailored to your individual goals and learning style.&nbsp;
                    <span className='print-ad-message'>
                        For more information regarding my background and services, please visit mattdeanmiller.com/tutoring.
                    </span>
                </p>
                <p className='tutoring-section-title'>Subjects Offered</p>
                <ul className='tutoring-list subjects-list'>
                    <li>SAT Prep: Test taking strategies, guided lessons, and math, reading, and writing exercises</li>
                    <li>Mathematics: Arithmetic, algebra, geometry, trigonometry, probability, calculus, and advanced mathematics.</li>
                    <li>Physics: Mechanics, electricity and magnetism, waves, and fundamental principles.</li>
                    <li>Software & Programming: Computer science, coding fundamentals, software development, and problem-solving.</li>
                    <li>Guitar: Beginner to advanced techniques, music theory, CAGED system, ear training, etc.</li>
                    <li>Music Theory: Reading music, rhythm, intervals, scales, chords, progressions, and more.</li>
                </ul>
                <p className='tutoring-section-title'>What You Can Expect</p>
                <ul className='tutoring-list expectations-list'>
                    <li>Patient, engaging, one-on-one instruction</li>
                    <li>Convenient in person or online instruction</li>
                    <li>Emphasis on understanding over memorization</li>
                    <li>Personalized lessons at your own pace</li>
                </ul>
                <p>
                    From elementary school students to college students and lifelong learners, all experience levels are welcome!
                </p>
                <p>
                    Learning doesn't have to be intimidating. With the right guidance, even the most complex subjects can become intuitive, engaging, and rewarding.
                </p>
                <p>
                    Contact me today at&nbsp;
                    <a className='tutoring-contact text-link' href='mailto:milmd90@gmail.com'>
                        milmd90@gmail.com
                    </a> 
                    &nbsp;to discuss your goals, rates, and availability!
                </p>
            </div>
        </div>
    );
}

export default Tutoring;
