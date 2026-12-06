import { useEffect, useState } from 'react'
import { isRemoteCmsEnabled } from '../services/cms/cmsConfig'

/**
 * Hydrates CMS-backed sections with immediate static fallback data and optional live CMS sync.
 */
export function useCmsContent(loader, initialData, depsKey = '') {
  const [remoteEntry, setRemoteEntry] = useState(null)

  useEffect(() => {
    if (!isRemoteCmsEnabled()) {
      return undefined
    }

    let active = true
    loader()
      .then((result) => {
        if (active && result !== undefined && result !== null) {
          setRemoteEntry({ key: depsKey, data: result })
        }
      })
      .catch(() => {
        // Retain static fallback on network failure
      })

    return () => {
      active = false
    }
  }, [loader, depsKey])

  if (remoteEntry && remoteEntry.key === depsKey) {
    return remoteEntry.data
  }
  return initialData
}
