/**
 * @file Interfaces - Configuration
 * @module docmark-factory-block/interfaces/Configuration
 */

import type {
  MarkerInfo,
  MarkersPack
} from '@flex-development/docmark-util-types'

/**
 * Configuration for an active block comment.
 *
 * @internal
 */
interface Configuration {
  /**
   * Whether continued lines can be indented in lieu of an explicit marker.
   */
  allowIndentedContinuation: boolean

  /**
   * Record where each key is a marker type and each value is an info object
   * representing the first marker in a registered marker sequence.
   *
   * @see {@linkcode MarkerInfo}
   * @see {@linkcode MarkersPack}
   */
  fm: Record<keyof Omit<MarkersPack, 'line'>, MarkerInfo>

  /**
   * The markers configuration.
   *
   * @see {@linkcode MarkersPack}
   */
  markers: MarkersPack
}

export type { Configuration as default }
