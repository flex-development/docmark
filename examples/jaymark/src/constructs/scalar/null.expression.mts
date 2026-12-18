/**
 * @file Constructs - nullExpression
 * @module examples/jaymark/constructs/nullExpression
 */

import factoryMarkers from '@flex-development/docmark-factory-markers'
import { fromString } from '@flex-development/docmark-factory-markers/utils'
import type {
  Code,
  Construct,
  Effects,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { tt } from '@flex-development/jaymark/symbol'

/**
 * The `null` expression construct.
 *
 * @const {Construct} nullExpression
 */
const nullExpression: Construct = { tokenize: tokenizeNullExpression }

export default nullExpression

/**
 * Tokenize `null`.
 *
 * @internal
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
function tokenizeNullExpression(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return startNull

  /**
   * Start the expression.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startNull(this: void, code: Code): State | undefined {
    effects.enter(tt.nullExpression)
    return tryNull(code)
  }

  /**
   * Try capturing the value `null`.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function tryNull(this: void, code: Code): State | undefined {
    return factoryMarkers(effects, endNull, nok, fromString('null'))(code)
  }

  /**
   * Finish the expression.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endNull(this: void, code: Code): State | undefined {
    effects.exit(tt.nullExpression)
    return ok(code)
  }
}
