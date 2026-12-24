/**
 * @file Type Aliases - Writable
 * @module docmark-util-types/types/Writable
 */

import type {
  Chunk,
  Code,
  Grapheme
} from '@flex-development/docmark-util-types'
import type { List } from '@flex-development/mark/core'

/**
 * Content that can be written to a tokenizer.
 *
 * A character code, string, or collection of chunks.\
 * Individual {@linkcode Grapheme}s cannot be written.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Code}
 * @see {@linkcode List}
 */
type Writable = Code | List<Chunk> | string

export type { Writable as default }
