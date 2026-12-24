/**
 * @file Type Aliases - SerializeChunks
 * @module docmark-util-types/types/SerializeChunks
 */

import type {
  Chunk,
  SerializeOptions
} from '@flex-development/docmark-util-types'

/**
 * Serialize a list of `chunks`.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode SerializeOptions}
 *
 * @this {void}
 *
 * @param {Chunk[]} chunks
 *  The chunks to serialize
 * @param {SerializeOptions | boolean | null | undefined} [options]
 *  The serialization options or whether to expand tabs
 * @return {string}
 *  The serialized chunks
 */
type SerializeChunks = (
  this: void,
  chunks: Chunk[],
  options?: SerializeOptions | boolean | null | undefined
) => string

export type { SerializeChunks as default }
