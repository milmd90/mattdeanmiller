export default function InfiniteScrollPost() {
    return (
        <main className='project'>
            <h2>Infinite Scroll Blog Post</h2>
            <div className='project-content'>
                <section>
                    <h3 className='section-header'>Overview</h3>
                    <div className='section-content'>
                        <p>
                            This article explores how infinite scrolling can improve browsing experiences and how the
                            Intersection Observer API can detect when content enters the viewport.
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
