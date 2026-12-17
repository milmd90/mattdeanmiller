export default function WebsitePost() {
    return (
        <main className='project'>
            <h2>Creating this Website</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <p>
                            This post describes the tools behind this website and how they have changed as the site has evolved.
                        </p>
                        <p>
                            The site is built with React and TypeScript, uses Vite for development and production builds, and is
                            hosted on Render. The source code is available on
                            <a className='show-link' target='_blank' rel='noopener noreferrer'
                                href='https://github.com/milmd90/PersonalSite'> GitHub</a>.
                        </p>
                    </div>
                </section>

                <section>
                    <h3 className='section-header'>Current Tools and Infrastructure</h3>
                    <div className='section-content'>
                        <h4 className='subsection-header'>React and TypeScript</h4>
                        <p>
                            React provides the component-based user interface, and TypeScript adds static types to components,
                            their props, and application data. Strict typing catches many mistakes during development and makes
                            code easier to understand and maintain.
                        </p>

                        <h4 className='subsection-header'>Vite</h4>
                        <p>
                            I created the TypeScript and React app with <code>npm create vite</code>. Vite provides the
                            development server and production build, replacing the older Create React App setup and its
                            separately configured Babel and Webpack toolchain.
                        </p>

                        <h4 className='subsection-header'>Render</h4>
                        <p>
                            Render hosts the site and builds and publishes it from the project repository.
                        </p>
                    </div>
                </section>

                <section>
                    <h3 className='section-header'>How the tools have changed</h3>
                    <div className='section-content'>
                        <p>
                            The main reason for the recent update was to convert the application to TypeScript. Its static,
                            strict typing is valuable: it documents expected data and component props, and catches mismatches
                            before they become runtime bugs. The older site used Create React App with Babel and Webpack and
                            was hosted on Heroku. The current app uses Vite's React and TypeScript template and is hosted on
                            Render. TypeScript now handles type-checking (and JavaScript compilation where configured), so I
                            no longer need a separate Babel setup. Vite supplies the development server and production
                            bundling, replacing the old Create React App/Webpack build setup with a simpler, more direct one.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
