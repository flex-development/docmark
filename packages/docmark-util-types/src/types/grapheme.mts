/**
 * @file Type Aliases - Grapheme
 * @module docmark-util-types/types/Grapheme
 */

import type { CodePoint } from '@flex-development/docmark-util-types'

/**
 * A grapheme cluster containing multiple code points.
 *
 * @see {@linkcode CodePoint}
 */
type Grapheme = readonly [CodePoint, CodePoint, ...CodePoint[]]

export type { Grapheme as default }
