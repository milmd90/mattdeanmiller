export default function BetterEveryTime() {
    return (
        <main className='project'>
            <h2>Better Every Time</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'><div className='project-grid'>
                            <div className='grid-8'>
                            <p>
                                Better Every Time is a website I made with tools and lessons for guitarists.
                                There are three main pages: the Tabulator, Scales and Arpeggios, and Music Theory Lessons.
                                The Tabulator is a way for guitarusts to explore different ways to translate chords into tabs.
                                Next, the Scales and Arpeggios page allows guitarists to visualize scales all over the fretboard.
                                Finally, the music theory page gives a thorough explanation for all the fundamental theory!
                            </p>
                            <p>
                                <a 
                                    className='text-link'
                                    href='https://www.bettereverytime.net' 
                                    target='_blank' 
                                    rel='noopener noreferrer'>
                                    Visit Better Every Time
                                </a>
                            </p>
                            </div>
                            <div className='grid-4'>
                                <a 
                                    href='https://www.bettereverytime.net/tabulator' 
                                    target='_blank' 
                                    rel='noopener noreferrer'>
                                    <img
                                        className='center'
                                        src='/assets/tabulator.png'
                                        alt='tabulator'
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <section>
                    <h3 className='section-header'>Architecture</h3>
                    <div className='section-content'>

                    </div>
                </section> */}
                <section>
                    <h3 className='section-header'>Languages & Tools</h3>
                    <div className='section-content'>
                        <h4 className='subsection-header'>TypeScript</h4>
                        <p>
                            TypeScript provides static, strict typing that catches many mistakes 
                            during development and makes code easier to understand and maintain.
                            Additionally, the Typescript transpiler handles translating jsx components
                            and bundling distributables.
                        </p>

                        <h4 className='subsection-header'>React</h4>
                        <p>
                            I used React to build a component-based single page application.
                            Some of the benefits of React include reusable components, declarative code, 
                            unidirectional data flow, and and efficient screen updates.
                        </p>

                        <h4 className='subsection-header'>Express</h4>
                        <p>
                            Express is a lightweight web framework for Node.js. It provides the server-side routes and
                            middleware used to handle requests from the React application and connect those requests to
                            the site's data and other services.
                        </p>

                        <h4 className='subsection-header'>PostgreSQL</h4>
                        <p>
                            I am using the relational database PostgreSQL to store structured application data. 
                            Currently, I am only storing data relating chords and tabs, but plan to introduce user accousts
                            for saving and editing tabs.
                        </p>

                        <h4 className='subsection-header'>GraphQL</h4>
                        <p>
                            GraphQL provides an API layer fbetween the server and the postgress database. 
                            Instead of requiring a separate endpoint for possible request, the client can request 
                            the fields it needs through a typed schema, while the server resolves those fields from 
                            the underlying data sources.
                        </p>

                        <h4 className='subsection-header'>Vite</h4>
                        <p>
                            I created this application with Vite using the command <code>npm create vite</code>. 
                            Vite generates a simple working application using your choice of several supported frameworks.
                            The generated application provides both the development server and production build. 
                            Vite replaces Create React App offering faster server startup, faster builds, and simpler 
                            configuration.
                        </p>

                        <h4 className='subsection-header'>Render</h4>
                        <p>
                            This site is hosted on Render.
                            Render is a web hosting platform that allows user to create websites with minimal configuration.
                            I connected Render directly to the GitHub repository and set it to automatically build and deploy 
                            the latest commit on my production branch.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
