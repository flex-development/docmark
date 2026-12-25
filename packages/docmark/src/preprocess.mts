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
 * The preprocessor:
 *
 * - Decodes byte input into text
 * - Optionally omits a leading byte order mark from the decoded string
 * - Normalizes line ending sequences into their corresponding stream sentinels
 *   when recognized by `options.eol` or [`eol`][eol]
 * - Normalizes horizontal tabs into tab and virtual space codes
 * - Preserves NUL characters by default, or substitutes with the replacement
 *   character when `options.nul` is `false`
 * - Uses {@linkcode Intl.Segmenter} to represent multi-code-point graphemes as
 *   grapheme chunks; ordinary text remains in string chunks
 * - Omits decoded empty strings by default;
 *   `options.allowEmptyChunk` preserves them as `codes.empty`
 *
 * Existing character code and grapheme chunks are preserved.
 *
 * Each invocation of the preprocessor processes input independently.\
 * Decoder, tab-column, and grapheme segmentation state is **not** retained
 * across calls.
 * Preprocess a complete text value when these operations need to span arbitrary
 * input boundaries.
 *
 * [eol]: https://github.com/flex-development/mark/blob/main/packages/mark-util-character/README.md#eolcode
 *
 * @see {@linkcode PreprocessOptions}
 * @see {@linkcode Preprocessor}
 *
 * @this {void}
 *
 * @param {PreprocessOptions | null | undefined} [options]
 *  The preprocessing options
 * @return {Preprocessor}
 *  The preprocessor
 */
function preprocess(
  this: void,
  options?: PreprocessOptions | null | undefined
): Preprocessor {
  return mark.preprocess(options)
}
