/**
 * @file Type Aliases - Write
 * @module docmark-util-types/types/Write
 */

import type { Event, Writable } from '@flex-development/docmark-util-types'

/**
 * Write content to the tokenizer.
 *
 * The eos code (`null`) can be used to signal end of stream.\
 * Intermediate writes return an empty event list, allowing the tokenizer to
 * continue processing content across subsequent writes.
 *
 * Empty string chunks are not supported.\
 * Use `preprocess` to process raw input before a write,
 * or explicitly represent empty string chunks with `codes.empty`.
 *
 * @see {@linkcode Event}
 * @see {@linkcode Writable}
 *
 * @this {void}
 *
 * @param {Writable} slice
 *  The content to write
 * @return {Event[]}
 *  The list of events if at the end of stream, otherwise an empty array
 */
type Write = (this: void, slice: Writable) => Event[]

export type { Write as default }
