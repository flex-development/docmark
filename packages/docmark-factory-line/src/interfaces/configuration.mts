/**
 * @file Interfaces - Configuration
 * @module docmark-factory-line/interfaces/Configuration
 */

import type { Markers } from '@flex-development/docmark-util-types'

/**
 * The active line comment configuration.
 *
 * @internal
 */
interface Configuration {
  /**
   * Whether continued lines can be indented in lieu of explicit markers.
   */
  allowIndentedContinuation: boolean

  /**
   * The continuation line markers configuration.
   *
   * @see {@linkcode Markers}
   */
  continuationMarkers: Markers | undefined

  /**
   * The default line markers configuration.
   *
   * @see {@linkcode Markers}
   */
  markers: Markers
}

export type { Configuration as default }
