/**
 * @file Type Aliases - Chunk
 * @module docmark-util-types/types/Chunk
 */

import type { Code, Grapheme } from '@flex-development/docmark-util-types'

/**
 * A character code, grapheme cluster,
 * or slice of a buffer in the form of a string.
 *
 * @see {@linkcode Code}
 * @see {@linkcode Grapheme}
 */
type Chunk = Code | Grapheme | string

export type { Chunk as default }
