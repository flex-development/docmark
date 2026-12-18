/**
 * @file preprocess
 * @module docmark/preprocess
 */

import type {
  PreprocessOptions,
  Preprocessor
} from '@flex-development/docmark-util-types'
import * as mark from '@flex-development/mark-parser'

export default preprocess

/**
 * Create a preprocessor to turn a value into chunks.
 *
 * @see {@linkcode Preprocessor}
 * @see {@linkcode PreprocessOptions}
 *
 * @this {void}
 *
 * @param {PreprocessOptions | null | undefined} [options]
 *  The configuration options
 * @return {Preprocessor}
 *  The preprocessor
 */
function preprocess(
  this: void,
  options?: PreprocessOptions | null | undefined
): Preprocessor {
  return mark.preprocess(options)
}
