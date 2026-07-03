import { useParams, Link, useNavigate } from 'react-router-dom';
import { POSTS } from '../data/data';

function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post     = POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="page-content not-found">
        <h1>Post not found</h1>
        <Link to="/blog" className="btn primary">← Back to blog</Link>
      </div>
    );
  }

  return (
    <div className="page-content post-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="post-header">
        <div className="post-meta-row">
          
          <span className="post-read">{post.readTime}</span>
        </div>
        <h1 className="page-title">{post.title}</h1>
      </div>

      <div className="post-body">
        {post.body.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="post-footer">
        <Link to="/blog" className="btn secondary">← All posts</Link>
      </div>
    </div>
  );
}

export default BlogPost;