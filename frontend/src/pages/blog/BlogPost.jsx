import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/common/Container'
import { useCmsContent } from '../../hooks/useCmsContent'
import { getBlogPostBySlug } from '../../services/cms/cmsClient'
import { BLOG_ARTICLES } from './blogData'
import './Blogs.css'

function BlogPost({ slug }) {
  const initialArticle =
    BLOG_ARTICLES.find((item) => item.slug === slug) || BLOG_ARTICLES[0]
  const loadArticle = useCallback(() => getBlogPostBySlug(slug), [slug])
  const article = useCmsContent(loadArticle, initialArticle, slug)

  return (
    <main className="blogs-page">
      <Container>
        <article className="blog-article-wrap">
          <Link to="/blogs/" className="blog-back-link">
            &larr; Back to Blogs
          </Link>

          <img
            src={article.image}
            alt={article.title}
            className="blog-article-banner"
            decoding="async"
          />

          <p className="blogs-meta">
            {article.date} | {article.author}
          </p>
          <h1 className="blog-article-title">{article.title}</h1>

          <div className="blog-article-body">
            {(article.blocks || []).slice(2).map((block, index) => {
              if (block.text === article.title) return null
              if (block.tag === 'h1' || block.tag === 'h2' || block.tag === 'h3') {
                return <h3 key={index}>{block.text}</h3>
              }
              if (block.tag === 'h4') {
                return <h4 key={index}>{block.text}</h4>
              }
              if (block.tag === 'li') {
                return <li key={index}>{block.text}</li>
              }
              return <p key={index}>{block.text}</p>
            })}
          </div>
        </article>
      </Container>
    </main>
  )
}

export default BlogPost
