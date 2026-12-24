/**
 * @file Type Aliases - MarkerSequence
 * @module docmark-util-types/types/MarkerSequence
 */

import type {
  CodeCheck,
  Marker,
  MarkerInfo
} from '@flex-development/docmark-util-types'

/**
 * A non-empty sequence of marker configurations.
 *
 * Each element specifies a marker to consume and, optionally, the token type to
 * emit for that marker.
 *
 * At least one element is required.
 *
 * @see {@linkcode CodeCheck}
 * @see {@linkcode MarkerInfo}
 * @see {@linkcode Marker}
 */
type MarkerSequence = [
  marker: CodeCheck | Marker | MarkerInfo,
  ...markers: (CodeCheck | Marker | MarkerInfo)[]
]

export type { MarkerSequence as default }
