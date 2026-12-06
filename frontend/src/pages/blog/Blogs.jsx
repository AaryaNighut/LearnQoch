import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { useCmsContent } from '../../hooks/useCmsContent'
import { getBlogPosts, getBlogTopics } from '../../services/cms/cmsClient'
import { BLOG_ARTICLES, BLOG_TOPICS } from './blogData'
import './Blogs.css'

function Blogs() {
  const articles = useCmsContent(getBlogPosts, BLOG_ARTICLES, 'blog-list')
  const topics = useCmsContent(getBlogTopics, BLOG_TOPICS, 'blog-topics')

  const featuredPosts = articles.slice(0, 2)
  const blogPosts = articles.slice(2)

  return (
    <main className="blogs-page">
      <section className="blogs-hero">
        <Container>
          <h1 className="blogs-heading">Blogs</h1>

          <div className="blogs-top-grid">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="blogs-top-card">
                <Link to={`/${post.slug}/`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    decoding="async"
                  />
                </Link>
                <h2 className="blogs-top-title">
                  <Link to={`/${post.slug}/`}>{post.title}</Link>
                </h2>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="blogs-list-section">
        <Container>
          <div className="blogs-list">
            {blogPosts.map((post) => (
              <article key={post.slug} className="blogs-row">
                <div className="blogs-row-thumb">
                  <Link to={`/${post.slug}/`}>
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                </div>

                <div>
                  <h2 className="blogs-row-title">
                    <Link to={`/${post.slug}/`}>{post.title}</Link>
                  </h2>
                  <p className="blogs-meta">
                    {post.date} | {post.author}
                  </p>
                  <p className="blogs-excerpt">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="blogs-topics-section">
        <Container>
          <div className="blogs-topics-head">
            <h2>Explore More Topics</h2>
            <p>
              Ready to brush up on something new? We&apos;ve got more to read right this way.
            </p>
          </div>

          <div className="blogs-topics-grid">
            {topics.map((topic) => (
              <Link
                key={topic.slug}
                to={`/category/${topic.slug}/`}
                className="blogs-topic-btn"
              >
                {topic.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}

export default Blogs
