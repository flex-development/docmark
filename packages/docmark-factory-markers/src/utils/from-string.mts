/**
 * @file Utilities - fromString
 * @module docmark-factory-markers/utils/fromString
 */

import type { MarkerSequence } from '@flex-development/docmark-util-types'
import { checker } from '@flex-development/mark-util-character'

/**
 * Create a marker sequence from a string.
 *
 * @see {@linkcode MarkerSequence}
 *
 * @category
 *  utils
 *
 * @this {void}
 *
 * @param {string} string
 *  The string to convert
 * @return {MarkerSequence}
 *  The marker sequence
 */
function fromString(this: void, string: string): MarkerSequence {
  return [...string].map(ch => {
    return { code: checker(ch), type: null }
  }) as MarkerSequence
}

export default fromString
