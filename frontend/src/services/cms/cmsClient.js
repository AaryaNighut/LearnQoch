import { BLOG_ARTICLES, BLOG_TOPICS } from '../../pages/blog/blogData'
import {
  ASSOCIATE_BODIES,
  CLIENT_INSTITUTIONS,
  FOOTER_QUICK_LINKS,
  HEADER_NAV,
  SITE_INFO,
} from '../../utils/siteData'
import { CMS_CONFIG, isRemoteCmsEnabled } from './cmsConfig'

/**
 * Performs a timeout-guarded JSON fetch against the configured CMS endpoint.
 */
async function fetchJsonWithTimeout(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), CMS_CONFIG.timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) {
      throw new Error(`CMS request failed with status ${res.status}`)
    }
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

function stripHtmlTags(rawHtml = '') {
  return rawHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function normalizeWpPost(wpPost) {
  const embeddedMedia = wpPost._embedded?.['wp:featuredmedia']?.[0]?.source_url
  const authorName = wpPost._embedded?.author?.[0]?.name || 'LearnQoch Editorial'
  const excerptText = stripHtmlTags(wpPost.excerpt?.rendered || '')
  const bodyText = stripHtmlTags(wpPost.content?.rendered || '')

  return {
    slug: wpPost.slug,
    title: stripHtmlTags(wpPost.title?.rendered || ''),
    image: embeddedMedia || '/images/featured-blog-admissions.png',
    date: new Date(wpPost.date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }),
    author: authorName,
    categories: [],
    excerpt: excerptText,
    blocks: bodyText
      ? [
          { tag: 'p', text: wpPost.slug },
          { tag: 'p', text: authorName },
          { tag: 'p', text: bodyText },
        ]
      : [],
  }
}

function buildSanityGroqUrl(query) {
  const host = `https://${CMS_CONFIG.sanityProjectId}.api.sanity.io/v${CMS_CONFIG.sanityApiVersion}/data/query/${CMS_CONFIG.sanityDataset}`
  return `${host}?query=${encodeURIComponent(query)}`
}

/**
 * Fetches blog posts from the active CMS adapter, falling back safely to static data.
 */
export async function getBlogPosts() {
  if (!isRemoteCmsEnabled()) {
    return BLOG_ARTICLES
  }

  try {
    if (CMS_CONFIG.provider === 'wordpress') {
      const data = await fetchJsonWithTimeout(
        `${CMS_CONFIG.wpApiBase}/posts?_embed&per_page=12`,
      )
      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeWpPost)
      }
    }

    if (CMS_CONFIG.provider === 'sanity') {
      const groq =
        '*[_type == "post"] | order(publishedAt desc)[0...12]{ "slug": slug.current, title, "image": mainImage.asset->url, "date": publishedAt, "author": author->name, excerpt, "categories": categories[]->slug.current }'
      const json = await fetchJsonWithTimeout(buildSanityGroqUrl(groq))
      if (Array.isArray(json?.result) && json.result.length > 0) {
        return json.result
      }
    }
  } catch {
    // Graceful static fallback keeps the frontend resilient when offline
  }

  return BLOG_ARTICLES
}

/**
 * Resolves a single blog article by slug via CMS or local static catalog.
 */
export async function getBlogPostBySlug(slug) {
  const posts = await getBlogPosts()
  return posts.find((item) => item.slug === slug) || BLOG_ARTICLES[0]
}

/**
 * Retrieves blog topic taxonomy items via CMS or static defaults.
 */
export async function getBlogTopics() {
  if (!isRemoteCmsEnabled()) {
    return BLOG_TOPICS
  }

  try {
    if (CMS_CONFIG.provider === 'sanity') {
      const groq = '*[_type == "category"] | order(title asc){ "label": title, "slug": slug.current }'
      const json = await fetchJsonWithTimeout(buildSanityGroqUrl(groq))
      if (Array.isArray(json?.result) && json.result.length > 0) {
        return json.result
      }
    }
  } catch {
    // Fallback to static topics
  }

  return BLOG_TOPICS
}

/**
 * Retrieves global site navigation, contact info, and institutional partners.
 */
export async function getSiteSettings() {
  return {
    siteInfo: SITE_INFO,
    headerNav: HEADER_NAV,
    footerQuickLinks: FOOTER_QUICK_LINKS,
    associateBodies: ASSOCIATE_BODIES,
    clientInstitutions: CLIENT_INSTITUTIONS,
  }
}
