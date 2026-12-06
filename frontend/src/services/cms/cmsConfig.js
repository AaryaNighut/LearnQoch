/**
 * Frontend CMS runtime configuration read from Vite environment variables.
 * Defaults safely to static local data when no external CMS is configured.
 */
export const CMS_CONFIG = {
  provider: import.meta.env.VITE_CMS_PROVIDER || 'static',
  wpApiBase:
    import.meta.env.VITE_WP_API_BASE || 'https://learnqoch.com/wp-json/wp/v2',
  sanityProjectId: import.meta.env.VITE_SANITY_PROJECT_ID || '',
  sanityDataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  sanityApiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2025-01-01',
  timeoutMs: 8000,
}

export function isRemoteCmsEnabled() {
  if (CMS_CONFIG.provider === 'wordpress') {
    return Boolean(CMS_CONFIG.wpApiBase)
  }
  if (CMS_CONFIG.provider === 'sanity') {
    return Boolean(CMS_CONFIG.sanityProjectId)
  }
  return false
}
