/**
 * @file fromString
 * @module docmark-factory-markers/fromString
 */

import type { MarkerSequence } from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * Create a marker sequence from a non-empty string.
 *
 * Each Unicode code point in the string is represented by a marker info object
 * containing its corresponding character code.\
 * Each marker has a token `type` of `null`,
 * so matching character codes are consumed without emitting individual tokens.
 *
 * The string is not preprocessed.
 *
 * @see {@linkcode MarkerSequence}
 *
 * @this {void}
 *
 * @param {string} string
 *  The marker string
 * @return {MarkerSequence}
 *  The marker sequence
 */
function fromString(this: void, string: string): MarkerSequence {
  ok(string.length, 'expected non-empty marker string')

  return [...string].map(ch => ({
    code: ch.codePointAt(0)!,
    type: null
  })) as MarkerSequence
}

export default fromString
