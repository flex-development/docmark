/**
 * @file factorySpace
 * @module docmark-factory-space/factory
 */

import type { Options } from '@flex-development/docmark-factory-space'
import type {
  Effects,
  State,
  TokenFields,
  TokenType
} from '@flex-development/docmark-util-types'
import factory from '@flex-development/mark-factory-space'

export default factorySpace

/**
 * Tokenize spaces and tabs.
 *
 * @see {@linkcode Effects}
 * @see {@linkcode Options}
 * @see {@linkcode State}
 *
 * @this {void}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {Options | null | undefined} [options]
 *  The tokenization options
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  options?: Options | null | undefined
): State

/**
 * Tokenize spaces and tabs.
 *
 * @see {@linkcode Effects}
 * @see {@linkcode State}
 * @see {@linkcode TokenType}
 *
 * @this {void}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {TokenType | null | undefined} [type]
 *  The token type to capture whitespace as.\
 *  If omitted, whitespace will be captured without emitting a token
 * @param {number | null | undefined} [max]
 *  The maximum number of spaces/tabs to consume (exclusive)
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  type?: TokenType | null | undefined,
  max?: number | null | undefined
): State

/**
 * Tokenize spaces and tabs.
 *
 * @see {@linkcode Effects}
 * @see {@linkcode Options}
 * @see {@linkcode State}
 * @see {@linkcode TokenFields}
 * @see {@linkcode TokenType}
 *
 * @this {void}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {Options | TokenType | null | undefined} [options]
 *  The tokenization options or the token type to capture whitespace as
 * @param {number | null | undefined} [max]
 *  The maximum number of spaces/tabs to consume (exclusive)
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  options?: Options | TokenType | null | undefined,
  max?: number | null | undefined
): State {
  return factory(effects, ok, options as TokenType, max)
}
