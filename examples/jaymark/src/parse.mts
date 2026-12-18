/**
 * @file parse
 * @module examples/jaymark
 */

import * as docmark from '@flex-development/docmark'
import { tags } from '@flex-development/docmark-extension-tags'
import { codes } from '@flex-development/docmark-util-symbol'
import type {
  Code,
  ParseContext,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { constants } from '@flex-development/jaymark/symbol'
import { lineEnding } from '@flex-development/mark-util-character'
import syntax from './extension.mts'
import language from './initialize/language.mts'

export default parse

/**
 * Create a parser.
 *
 * Tokenizers deal with one content type.\
 * The parser is the object dealing with it all.
 *
 * @see {@linkcode ParseContext}
 *
 * @this {void}
 *
 * @return {ParseContext}
 *  The parse context
 */
function parse(this: void): ParseContext {
  return docmark.parse({
    eol,
    extensions: [syntax, tags],
    finalizeContext,
    initializers: { language }
  })

  /**
   * Check if `code` represents a line ending.
   *
   * @this {void}
   *
   * @param {unknown} code
   *  The character code to check
   * @return {code is NonNullable<Code>}
   *  Whether `code` is a line ending code
   */
  function eol(this: void, code: unknown): code is NonNullable<Code> {
    return code === codes.ls || code === codes.ps || lineEnding(code)
  }

  /**
   * Finalize the tokenization context.
   *
   * @this {void}
   *
   * @param {TokenizeContext} self
   *  The base tokenization context
   * @return {undefined}
   */
  function finalizeContext(this: void, self: TokenizeContext): undefined {
    switch (self.contentType) {
      case constants.contentTypeLanguage:
        self.debug.namespace = `jaymark:${self.contentType}`
        break
      default:
        break
    }

    return void self
  }
}
