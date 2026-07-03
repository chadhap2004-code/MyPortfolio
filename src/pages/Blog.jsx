import { Link } from 'react-router-dom';
import { POSTS } from '../data/data';

function Blog() {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Blog</h1>
        <p className="page-sub">Writing about React, ML, and the learning journey.</p>
      </div>

      <div className="post-list">
        {POSTS.map(post => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="post-card">
            <div className="post-meta-row">
           
              <span className="post-read">{post.readTime}</span>
            </div>
            <h2 className="post-title">{post.title}</h2>
            <p className="post-excerpt">{post.excerpt}</p>
            <span className="read-more">Read more →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Blog;
