/**
 * @file Interfaces - AttentionMarkers
 * @module docmark-util-types/interfaces/AttentionMarkers
 */

import type { Marker } from '@flex-development/docmark-util-types'

/**
 * Markdown attention marker settings.
 */
interface AttentionMarkers {
  /**
   * The list of character codes representing attention markers.
   *
   * @see {@linkcode Marker}
   */
  null?: Marker[] | null | undefined
}

export type { AttentionMarkers as default }
