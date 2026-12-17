import './resume.scss';

function Resume() {
    return (
        <div className='page'>
            <h2>Resume</h2>
            <div className='resume'>
                <div className='section'>
                    <div className='title'>
                        EXPERIENCE
                    </div>
                    <div className='content'>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Sylvan Learning Center
                                </div>
                                <div className='date'>
                                    04/26 - Present
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Classroom Tutor</li>
                                <li>Instructor for Math, Reading, and Writing, specializing in upper level Math and SAT Prep	</li>
                                <li>In person and virtual instruction with students of all ages</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    2U/edX
                                </div>
                                <div className='date'>
                                    04/23 - 05/25
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Software Bootcamp Instructor</li>
                                <li>Primary instructor for in-person and virtual bootcamps focusing on web development</li>
                                <li>Engaged students in hands on experience developing full stack web applications</li>
                                <li>Exercised clear communication and quick debugging in unfamiliar codebases</li>
                                <li>Course curriculum included HTML5, CSS3, JavaScript, Node, Express, Redux, jQuery, 
                                    Handlebars, React, Context API, Tailwind, Design Patterns, Typescript, Python, 
                                    Firebase, MongoDB, PostgresQL, GraphQL, Command Line, and Git</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Hive
                                </div>
                                <div className='date'>
                                    07/22 - 04/23
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Software Developer</li>
                                <li>Implemented logic for new Electron Desktop API with backwards compatibility</li>
                                <li>Consolidated polling for calendar events consumed across application</li>
                                <li>Added support for Microsoft Outlook application integration</li>
                                <li>Provided numerous features, performance enhancements, and bug fixes</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    OrderMyGear
                                </div>
                                <div className='date'>
                                    01/17 - 08/21
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Senior Software Developer, Front End Code Owner</li>
                                <li>Technical Lead for features including Inventory Limits and Regional Pricing</li>
                                <li>Lead cross-functional team to create documentation, designs, and stories</li>
                                <li>Built React UI library with responsive, mobile first, servers-side-rendered components</li>
                                <li>Developed Go microservice for internal payment processing and Stripe integration</li>
                                <li>Restructured Stripe processing sequence to allow charge and refund idempotency</li>
                                <li>Updated store checkout to use Stripe V3 Elements for dynamic validation and improved security</li>
                                <li>Added platform functionality to monitor and limit product available quantities </li>
                                <li>Created a Slack App and GCP Pub/Sub to post tagged application logs to Slack channel</li>
                                <li>Published post on Infinite Scroll and Intersection Observer API on Greenfield blog</li>
                                <li>Delivered presentations on topics including React, machine learning, and 3D image rendering</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Trilogy Education Services
                                </div>
                                <div className='date'>
                                    10/17 - 04/18
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Full Stack Bootcamp Instructor, SMU</li>
                                <li>Primary instructor for in-person bootcamp focusing on web development</li>
                                <li>Engaged students in hands on experience developing full stack web applications</li>
                                <li>Exercised clear communication and quick debugging in unfamiliar codebases</li>
                                <li>Taught full stack material including HTML5, CSS3, JavaScript, jQuery, Node.js, Express.js, React.js, 
                                Bookshelf.js, Java, Database Theory, Firebase, MongoDB, MySQL, Command Line, and Git</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Graphiq
                                </div>
                                <div className='date'>
                                    01/16 - 08/16
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Software Engineer, Visualization Team</li>
                                <li>Created platform tools utilized by Graphiq’s internal team to create data visualizations</li>
                                <li>Designed and built two types of interactive visualizations,
                                    which receive a combined total of 15 million views per month across top publisher sites like AOL, Fox News, USA Today</li>
                                <li>Responsible for Graphiq's customer feedback interface, including integration and management of Intercom</li>
                                <li>Designed and built an internal RESTful API that allowed Graphiq employees to rapidly make updates to thousands of visualizations</li>
                            </ul>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    ECS Federal
                                </div>
                                <div className='date'>
                                    11/14 - 12/15
                                </div>
                            </div>
                            <ul className='info'>
                                <li className='subheader'>Computer Programmer</li>
                                <li>Full stack developer on web application for interacting with National Address Database</li>
                                <li>Lead designer of UI for application using Javascript, HTML, and CSS</li>
                                <li>Developed back end model of application using Java</li>
                                <li>Used Oracle SQL to interact with databases from web application</li>
                                <li>Connected Java code to C library through Java Native Access (JNA)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='section'>
                    <div className='title'>
                        EDUCATION
                    </div>
                    <div className='content'>
                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Rhodes College
                                </div>
                                <div className='date'>
                                    08/09 - 05/13
                                </div>
                            </div>
                            <div className='info'>
                                <div className='column'>
                                    Bachelor of Science: Physics
                                </div>
                                <div className='column'>
                                    Major GPA: 3.7/4.0
                                </div>
                            </div>
                            <div className='info'>
                                <div className='column'>
                                    Mathematics minor
                                </div>
                                <div className='column'>
                                    Overall GPA: 3.68/4.0
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className='section'>
                    <div className='title'>
                        CERTIFICATIONS
                    </div>
                    <div className='content'>
                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Caltech Learning from Data Certificate
                                </div>
                                <div className='date'>
                                    12/17
                                </div>
                            </div>
                            <div className='info'>
                                edX Course Certificate, License 0aa88675433542e1bfd74228dc12bd04
                            </div>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Stanford Machine Learning Certificate
                                </div>
                                <div className='date'>
                                    11/16
                                </div>
                            </div>
                            <div className='info'>
                                Coursera Course Certificates, License Z6S3XZ7UZ6XN
                            </div>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    AWS Certified Developer - Associate
                                </div>
                                <div className='date'>
                                    08/16
                                </div>
                            </div>
                            <div className='info'>
                                Amazon Web Services, License AWS-ADEV-5458
                            </div>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    North Carolina State University
                                </div>
                                <div className='date'>
                                    01/14 - 12/14
                                </div>
                            </div>
                            <div className='info'>
                                <div className='column'>
                                    Computer Programming Certificate
                                </div>
                                <div className='column'>
                                    Overall GPA: 4.0/4.0
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* <div className='section'>
                    <div className='title'>
                        BACKGROUND
                    </div>
                    <div className='content'>
                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    NCSU Robotics Club
                                </div>
                                <div className='date'>
                                    05/14 - 11/14
                                </div>
                            </div>
                            <div className='info'>
                                Updated python mobile Android application to control team robot
                            </div>
                        </div>
                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Physics Instructor
                                </div>
                            </div>
                            <div className='info-date'>
                                <div className='info-date-item'>
                                    Lab Instructor, Physics for Engineers and Scientists Laboratory, NCSU
                                </div>
                                <div className='date'>
                                    08/13 - 12/13
                                </div>
                            </div>
                            <div className='info-date'>
                                <div className='info-date-item'>
                                    Teaching Assistant, Fundamentals of Physics II Laboratory, Rhodes College
                                </div>
                                <div className='date'>
                                    01/11 - 05/11
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* <div className='section'>
                    <div className='title'>
                        RESEARCH
                    </div>
                    <div className='content'>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    North Carolina State Researcher
                                </div>
                                <div className='date'>
                                    05/13 - 12/13
                                </div>
                            </div>
                            <div className='info'>
                                <li>Developed theoretical model for experimental diffusion data using Mathematica</li>
                            </div>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    Rhodes College Research Assistant
                                </div>
                                <div className='date'>
                                    08/09 - 05/13
                                </div>
                            </div>
                            <div className='info'>
                                <li>Studied galactic outflow through Voronoi tessellation using IDL</li>
                                <li>Studied orientation of lamellar structures in Ultra-High Molecular Weight Polyethylene</li>
                                <li>Studied nuclei energy levels of Gadolinium isotope 154</li>
                                <li>Constructed and tested neutron detectors designed for the MoNA Collaboration</li>
                                <li>Collaborated on experiments at the NSCL at Michigan State using MoNA</li>
                            </div>
                        </div>

                        <div className='subsection'>
                            <div className='info-header'>
                                <div className='item'>
                                    University of Alabama at Birmingham REU
                                </div>
                                <div className='date'>
                                    05/11 - 08/11
                                </div>
                            </div>
                            <div className='info'>
                                <li>Studied the conversion of tungsten-based nanoparticles in CVD</li>
                            </div>
                        </div>
                    </div>
                </div> */}

                <div className='section'>
                    <div className='title'>
                        HONORS
                    </div>
                    <div className='content'>
                        <div className='subsection'>
                            <div className='info orphan'>
                                Taylor Physics Fellow, Rhodes College Fellow, Sigma Pi Sigma
                            </div>
                        </div>
                    </div>
                </div>

                <div className='section'>
                    <div className='title'>
                        TECHNOLOGIES
                    </div>
                    <div className='content'>
                        <div className='subsection'>
                            <div className='info orphan'>
                                Javascript, Typescript, React, Node, Express, Redux, Context API, 
                                PHP, Golang, Python, Java, GraphQL, MySQL, PostgresQL, MongoDB, 
                                Git, Docker, Kubernetes, AWS, GCP, Copilot, Claude, Cursor, v0
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Resume;
