export default function InfiniteScrollPost() {
    return (
        <main className='project'>
            <h2>Infinite Scroll Blog Post</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <p>
                            During my time as a software engineer at OrderMyGear, I authored a 
                            technical article for the OrderMyGear Blog exploring how infinite 
                            scrolling can create a more seamless and intuitive browsing experience. 
                            The article discusses how developers can leverage the Intersection 
                            Observer API to efficiently detect when elements enter the viewport, 
                            dynamically load content, and improve the overall user experience.
                        </p>
                        <p>
                            <a
                                className='show-link'
                                target='_blank'
                                rel='noopener noreferrer'
                                href='https://www.ordermygear.com/blog/the-advantages-of-infinite-scroll-and-intersection-observer-api/'
                            >Read the article</a>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
