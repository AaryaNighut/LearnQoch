import { Link, useParams } from 'react-router-dom'
import Container from '../../components/common/Container'
import { BLOG_ARTICLES, BLOG_TOPICS } from './blogData'
import './Blogs.css'

function BlogCategory() {
  const { slug } = useParams()
  const topic = BLOG_TOPICS.find((t) => t.slug === slug)
  const posts = topic
    ? BLOG_ARTICLES.filter((a) => a.categories.includes(topic.slug))
    : BLOG_ARTICLES

  return (
    <main className="blogs-page">
      <section className="blogs-hero">
        <Container>
          <Link to="/blogs/" className="blog-back-link">
            &larr; Back to All Blogs
          </Link>
          <h1 className="blogs-heading">
            {topic ? topic.label : 'Learning Management System (LMS)'}
          </h1>
        </Container>
      </section>

      <section className="blogs-list-section">
        <Container>
          {posts.length > 0 ? (
            <div className="blogs-list">
              {posts.map((post) => (
                <article key={post.slug} className="blogs-row">
                  <div className="blogs-row-thumb">
                    <Link to={`/${post.slug}/`}>
                      <img src={post.image} alt={post.title} />
                    </Link>
                  </div>

                  <div>
                    <h2 className="blogs-row-title">
                      <Link to={`/${post.slug}/`}>{post.title}</Link>
                    </h2>
                    <p className="blogs-meta">
                      {post.date} | {post.author}
                    </p>
                    {post.excerpt && (
                      <p className="blogs-excerpt">{post.excerpt}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="blogs-excerpt">
              Explore our latest articles on the <Link to="/blogs/">Blogs</Link>{' '}
              page.
            </p>
          )}
        </Container>
      </section>
    </main>
  )
}

export default BlogCategory
