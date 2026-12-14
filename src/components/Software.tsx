import WebsitePost from '../projects/WebsitePost';
import PingHeroku from '../projects/PingHeroku';
import Imposter from '../projects/Imposter';
import DataScience from '../projects/DataScience';

function Software() {
    return (
        <div className="page">
            <DataScience link="/posts/data-science" />
            <Imposter link="/posts/imposter" />
            <PingHeroku link="/posts/pingheroku" />
            <WebsitePost link="/posts/website" />
        </div>
    );
}

export default Software;
