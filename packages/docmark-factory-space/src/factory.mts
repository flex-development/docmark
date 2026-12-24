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
 * Tokenize whitespace.
 *
 * By default, the factory consumes character codes matched
 * by the `whitespace` predicate.\
 * A custom matcher can be supplied through `options.test`.\
 * The `eos` code cannot be matched.
 *
 * If the initial character code cannot be matched,
 * the factory switches to `options.nok` when provided, or to `ok` otherwise,
 * without emitting a token or consuming any character codes.
 *
 * The limit, `options.max`, counts matching character codes, not source offsets
 * or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * When the limit is `1` and the initial character code matches,
 * an empty token is emitted if a token type is specified.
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
 * Tokenize whitespace.
 *
 * The factory consumes character codes matched by the `whitespace` predicate.\
 * If the initial character code cannot be matched,
 * the factory switches to `options.nok` when provided, or to `ok` otherwise,
 * without emitting a token or consuming any character codes.
 *
 * The limit, `max`, counts matching character codes,
 * not source offsets or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * When the limit is `1` and the initial character code matches,
 * an empty token is emitted if a token type is specified.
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
 * Tokenize whitespace.
 *
 * By default, the factory consumes character codes matched
 * by the `whitespace` predicate.\
 * A custom matcher can be supplied through `options.test`.\
 * The `eos` code cannot be matched.
 *
 * If the initial character code cannot be matched,
 * the factory switches to `options.nok` when provided, or to `ok` otherwise,
 * without emitting a token or consuming any character codes.
 *
 * The limit counts matching character codes, not source offsets or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * When the limit is `1` and the initial character code matches,
 * an empty token is emitted if a token type is specified.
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
 *  The maximum number of whitespace codes to consume (exclusive)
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
