/**
 * @file Internal - writeComment
 * @module docmark/internal/writeComment
 */

import { codes } from '@flex-development/docmark-util-symbol'
import type {
  Chunk,
  CodePoint,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { eos, isGrapheme } from '@flex-development/mark-util-character'
import { ok as assert } from 'devlop'

/**
 * Write the active comment to the source `language` tokenizer.
 *
 * This is required for proper token positions at the `language` level,
 * and for `subtokenize` to properly replace chunks.
 *
 * Stream sentinels, line endings, and supplementary code points are preserved
 * and written directly to the `language` tokenizer so the tokenizer advances
 * position correctly.\
 * All other character codes are written as {@linkcode codes.break}.
 *
 * The `language` initializer is responsible for distinguishing preserved
 * comment content from source language content.
 * Because transient parsing state hasn't been cleared yet,
 * this can be done by checking {@linkcode language.parser.activeComment}.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {TokenizeContext} self
 *  The tokenization context
 * @param {TokenizeContext} language
 *  The source language tokenizer
 * @return {undefined}
 */
function writeComment(
  this: void,
  self: TokenizeContext,
  language: TokenizeContext
): undefined {
  assert(self.containerState, 'expected `containerState`')
  assert(self.containerState.comment, 'expected active comment')

  /**
   * The chunks spanning the active comment.
   *
   * @const {Chunk[]} chunks
   */
  const chunks: Chunk[] = self.sliceStream(self.containerState.comment)

  // write the active comment to the `language` tokenizer.
  for (const chunk of chunks) {
    assert(chunk !== codes.empty, 'did not expect preprocessed empty chunk')
    assert(!eos(chunk), 'did not expect `codes.eos`')
    assert(!self.break(chunk), 'did not expect stream break')

    // write a string chunk one code point at a time.
    if (typeof chunk === 'string') {
      for (const char of chunk) writeCode(char.codePointAt(0)!)
      continue
    }

    // write a grapheme chunk one code point at a time.
    if (isGrapheme(chunk)) {
      for (const code of chunk) writeCode(code)
      continue
    }

    // write a character code chunk.
    writeCode(chunk)
  }

  return void chunks

  /**
   * Write a character code to the source `language` tokenizer.
   *
   * Stream sentinels and line endings are preserved because they have special
   * position advancement semantics.
   *
   * Supplementary code points are preserved because they span two UTF-16 code
   * units, but advance the column by one (`1`).
   *
   * All remaining character codes are masked with {@linkcode codes.break}.
   *
   * @this {void}
   *
   * @param {CodePoint} code
   *  The character code to write
   * @return {undefined}
   */
  function writeCode(this: void, code: CodePoint): undefined {
    // preserve character codes with special position advancement semantics.
    if (self.eol(code) || code < codes.nul || code > 0xffff) {
      return void language.write([code])
    }

    // mask the character code with a stream break.
    return void language.write([codes.break])
  }
}

export default writeComment
