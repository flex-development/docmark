/**
 * @file Constructs - hashbang
 * @module examples/docmark-extension-typescript/constructs/hashbang
 */

import { factoryMarkers } from '@flex-development/docmark-factory-markers'
import { factorySpace } from '@flex-development/docmark-factory-space'
import {
  codes,
  constants,
  kind,
  tt
} from '@flex-development/docmark-util-symbol'
import type {
  Code,
  ContinuableConstruct,
  Effects,
  NamedConstruct,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { bos, eol, eos } from '@flex-development/mark-util-character'
import { ok as assert } from 'devlop'

/**
 * The hashbang comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @const {ContinuableConstruct & NamedConstruct} hashbang
 */
const hashbang: ContinuableConstruct & NamedConstruct = {
  add: constants.addConstructAfter,
  continuation: { tokenize: tokenizeHashbangContinuation },
  exit: exitHashbang,
  name: `${tt.comment}:${kind.hashbang}`,
  previous: previousHashbang,
  tokenize: tokenizeHashbang
}

export default hashbang

/**
 * Exit a hashbang comment.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @return {undefined}
 */
function exitHashbang(this: TokenizeContext, effects: Effects): undefined {
  assert(this.parser.constructs.disable.null, 'expected `disable.null`')
  this.parser.constructs.disable.null.push(hashbang.name)
  return void effects.exit(tt.comment)
}

/**
 * Check if `code` can precede a hashbang comment.
 *
 * @this {TokenizeContext}
 *
 * @param {Code} code
 *  The previous character code
 * @return {boolean}
 *  Whether `code` can precede a hashbang comment
 */
function previousHashbang(this: TokenizeContext, code: Code): boolean {
  return bos(code)
}

/**
 * Tokenize a hashbang comment.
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
function tokenizeHashbang(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return startHashbang

  /**
   * At the beginning of a hashbang comment.
   *
   * > 👉 **Note**: `␊` represents a line ending.
   *
   * @example
   *  ```markdown
   *  > |#!/usr/bin/env node␊
   *     ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startHashbang(this: void, code: Code): State | undefined {
    assert(code === codes.numberSign, 'expected `codes.numberSign`')

    effects.enter(tt.comment, { kind: kind.hashbang })
    effects.enter(tt.commentOpener)

    return factoryMarkers(effects, afterFirstMarker, nok, code)(code)
  }

  /**
   * After the first comment marker.
   *
   * > 👉 **Note**: `␊` represents a line ending.
   *
   * @example
   *  ```markdown
   *  > |#!/usr/bin/env node␊
   *      ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function afterFirstMarker(this: void, code: Code): State | undefined {
    if (code !== codes.exclamationMark) return nok(code)

    effects.consume(code)
    effects.exit(tt.commentOpener)

    return factorySpace(effects, startPath, tt.commentPadding)
  }

  /**
   * At the beginning of the interpreter path.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startPath(this: void, code: Code): State | undefined {
    assert(!eol(code), 'did not expect line ending')
    assert(!eos(code), 'did not expect end of stream')

    effects.enter(tt.interpreterPath)
    return insidePath(code)
  }

  /**
   * Inside the interpreter path.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function insidePath(this: void, code: Code): State | undefined {
    // interpreter path and comment terminated by end of stream.
    // the `source` initializer will handle closing the comment.
    if (eos(code)) {
      effects.exit(tt.interpreterPath)
      return ok(code)
    }

    // finish interpreter path before line ending.
    if (eol(code)) {
      effects.exit(tt.interpreterPath)
      effects.enter(tt.lineEnding)
      effects.consume(code)
      effects.exit(tt.lineEnding)
      return ok
    }

    effects.consume(code)
    return insidePath
  }
}

/**
 * Continue tokenizing a hashbang comment.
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
function tokenizeHashbangContinuation(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return nok
}
