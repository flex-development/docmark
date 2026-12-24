/**
 * @file Interfaces - Position
 * @module docmark-util-types/interfaces/Position
 */

import type { Place } from '@flex-development/docmark-util-types'

/**
 * Range between two points in the source content.
 *
 * The start of the range is inclusive, and the end is exclusive.\
 * An empty range has matching start and end locations.
 */
interface Position {
  /**
   * The place immediately following the last character code in the range.
   *
   * @see {@linkcode Place}
   */
  end: Place

  /**
   * The place at which the range starts.
   *
   * @see {@linkcode Place}
   */
  start: Place
}

export type { Position as default }
