export default function WebsitePost() {
    return (
        <main className='project'>
            <h2>Creating this Website</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <p>
                            This page describes the languages, tools, and process behind this website 
                            and how they have changed as the site has evolved.
                        </p>
                        <p>
                            The site is built with TypeScript and React, uses Vite for development and 
                            production builds, and is hosted on Render. The source code is available on my&nbsp;
                            <a 
                                className='text-link'
                                target='_blank' 
                                rel='noopener noreferrer' 
                                href='https://github.com/milmd90/mattdeanmiller'>
                                GitHub
                            </a>.
                        </p>
                    </div>
                </section>

                <section>
                    <h3 className='section-header'>Current Tools and Infrastructure</h3>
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

                <section>
                    <h3 className='section-header'>How the tools have changed</h3>
                    <div className='section-content'>
                        <p>
                            This site was originally made using Javascript, Create React App, Babel, Webpack, and Heroku.
                            Recently, I overahuled the application including converting it to Typescript. 
                            Not only does Typescript provide from strict static typing, the transpiler also replaced Babel and Webpack.
                            The current app uses Vite's React and TypeScript template and is hosted on Render. 
                            Vite supplies the development server and production bundling, replacing the old Create React 
                            App/Webpack build setup with a simpler, more direct one.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
