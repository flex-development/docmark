/**
 * @file Interfaces - Place
 * @module docmark-util-types/interfaces/Place
 */

import type { Point } from '@flex-development/docmark-util-types'

/**
 * A location in the source content (`line`/`column`/`offset`)
 * and chunk (`_index`, `_bufferIndex`, `_graphIndex`).
 *
 * The `_index` field of each place addresses a chunk.\
 * Within a string chunk, `_bufferIndex` is a UTF-16 code unit index.\
 * Within a grapheme chunk, `_graphIndex` is a code point index.\
 * At the start of a grapheme or string chunk, both internal indices may be `-1`
 * before the applicable index is initialized.\
 * An uninitialized chunk-relative index and an index of `0` address the same
 * location at that boundary.
 *
 * @see {@linkcode Point}
 *
 * @extends {Point}
 */
interface Place extends Point {
  /**
   * The position in a string chunk (`0`-indexed integer),
   * or `-1` when pointing to a grapheme or numeric chunk.
   */
  _bufferIndex: number

  /**
   * The position in a grapheme chunk (`0`-indexed integer),
   * or `-1` when pointing to a numeric or string chunk.
   */
  _graphIndex: number

  /**
   * The position in a list of chunks (`0`-indexed integer).
   */
  _index: number
}

export type { Place as default }
