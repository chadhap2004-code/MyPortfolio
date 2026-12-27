import { Link, useParams } from 'react-router-dom'
import { posts } from '../data/posts.js'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  return (
    <article className="page">
      <h1 className="post-title">{post ? post.title : 'No such post'}</h1>
      <div className="prose">
        {post?.body.split(/\n\s*\n/).map((text) => <p key={text}>{text}</p>)}
        <p><Link to="/writing">All posts</Link></p>
      </div>
    </article>
  )
}
