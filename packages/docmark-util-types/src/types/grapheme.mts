/**
 * @file Type Aliases - Grapheme
 * @module docmark-util-types/types/Grapheme
 */

import type { CodePoint } from '@flex-development/docmark-util-types'

/**
 * A grapheme cluster containing two or more {@linkcode CodePoint}s.
 */
type Grapheme = readonly [CodePoint, CodePoint, ...CodePoint[]]

export type { Grapheme as default }
