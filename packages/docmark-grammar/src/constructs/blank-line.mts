/**
 * @file Constructs - blankLine
 * @module docmark-grammar/constructs/blankLine
 */

import { factorySpace } from '@flex-development/docmark-factory-space'
import { constants, ev, tt } from '@flex-development/docmark-util-symbol'
import type {
  Code,
  Effects,
  Event,
  PartialConstruct,
  State,
  TokenizeContext,
  TokenType
} from '@flex-development/docmark-util-types'
import { bos, eos, whitespace } from '@flex-development/mark-util-character'

/**
 * The blank line construct.
 *
 * A blank line may start at the beginning of stream, after a line ending,
 * or after a `commentLinePrefix` token.
 *
 * When parsing comments, and there is no active comment,
 * blank lines are considered opaque content.\
 * Leading whitespace is consumed without emitting a token.\
 * Otherwise, leading whitespace is captured as a `linePrefix`.
 *
 * The terminating line ending or end-of-stream code remains unconsumed.
 *
 * This construct is expected to run at the `comment`, `comments`, or `flow`
 * content level.
 *
 * @category
 *  constructs
 *
 * @const {PartialConstruct} blankLine
 */
const blankLine: PartialConstruct = {
  partial: true,
  previous: previousBlankLine,
  tokenize: tokenizeBlankLine
}

export default blankLine

/**
 * Check whether a blank line may begin after `code`.
 *
 * A blank line may start at the beginning of stream, after a new line,
 * or after a `commentLinePrefix` `exit` event.
 *
 * @this {TokenizeContext}
 *
 * @param {Code} code
 *  The previous character code
 * @return {boolean}
 *  Whether a blank line may begin after `code`
 */
function previousBlankLine(this: TokenizeContext, code: Code): boolean {
  if (bos(code) || this.eol(code)) return true // beginning of stream or line.

  /**
   * The last emitted event.
   *
   * @const {Event | undefined} tail
   */
  const tail: Event | undefined = this.events[this.events.length - 1]

  // closed comment line prefix.
  return !!tail && tail[0] === ev.exit && tail[1].type === tt.commentLinePrefix
}

/**
 * Tokenize a blank line.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {State} nok
 *  The failed tokenization state
 * @return {State}
 *  The initial state
 */
function tokenizeBlankLine(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} self
   */
  const self: TokenizeContext = this

  return startBlankLine

  /**
   * At the beginning of a blank line.
   *
   * > 👉 **Note**: `␊` represents a line ending.
   *
   * @example
   *  ```markdown
   *  > | The tokenization context.␠␠␠␊
   *  > |␠␊
   *     ^
   *  > | @const {TokenizeContext} self␊
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startBlankLine(this: void, code: Code): State | undefined {
    // no whitespace.
    // check for line ending or end of stream.
    if (!whitespace(code)) return afterLinePrefix(code)

    /**
     * The token type to capture whitespace as.
     *
     * When parsing comments, and not inside an active comment, blank lines are
     * considered opaque content.\
     * Otherwise, leading whitespace is captured as a `linePrefix`.
     *
     * @const {TokenType | undefined} type
     */
    const type: TokenType | undefined =
      // not parsing comments.
      self.contentType !== constants.contentTypeComments ||
        // parsing comments, but a comment is active.
        self.containerState?.comment
        ? tt.linePrefix
        : undefined

    return factorySpace(effects, afterLinePrefix, type)(code)
  }

  /**
   * At eos/eol, after optional whitespace.
   *
   * > 👉 **Note**: `␊` represents a line ending.
   *
   * @example
   *  ```markdown
   *  > | * Tokenize a blank line.␊
   *  > | *␊
   *       ^
   *  > | * @this {TokenizeContext}
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function afterLinePrefix(this: void, code: Code): State | undefined {
    // confirmed blank line.
    // at a line ending or end of stream.
    if (self.eol(code) || eos(code)) return ok(code)

    // not a blank line.
    // this line has content on it.
    return nok(code)
  }
}
