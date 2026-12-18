/**
 * @file Constructs - booleanExpression
 * @module examples/jaymark/constructs/booleanExpression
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
 * The boolean expression construct.
 *
 * @const {Construct} booleanExpression
 */
const booleanExpression: Construct = { tokenize: tokenizeBooleanExpression }

export default booleanExpression

/**
 * Tokenize a boolean expression.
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
function tokenizeBooleanExpression(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return startBoolean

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
  function startBoolean(this: void, code: Code): State | undefined {
    effects.enter(tt.booleanExpression)
    return tryFalse(code)
  }

  /**
   * Try capturing the value `false`.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function tryFalse(this: void, code: Code): State | undefined {
    return factoryMarkers(
      effects,
      endBoolean,
      tryTrue,
      fromString('false')
    )(code)
  }

  /**
   * Try capturing the value `true`.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function tryTrue(this: void, code: Code): State | undefined {
    return factoryMarkers(effects, endBoolean, nok, fromString('true'))(code)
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
  function endBoolean(this: void, code: Code): State | undefined {
    effects.exit(tt.booleanExpression)
    return ok(code)
  }
}
