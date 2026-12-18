/**
 * @file factoryIdentifier
 * @module docmark-factory-identifier/factory
 */

import { tt } from '@flex-development/docmark-util-symbol'
import type {
  Effects,
  State,
  TokenType
} from '@flex-development/docmark-util-types'
import factory from '@flex-development/mark-factory-identifier'
import token from './internal/token.mts'

/**
 * Tokenize an identifier.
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
 * @param {State} nok
 *  The failed tokenization state
 * @param {TokenType | null | undefined} [type]
 *  The token type to capture the identifier as.
 *  If `undefined`, defaults to {@linkcode tt.identifier}
 * @return {State}
 *  The initial state
 */
function factoryIdentifier(
  this: void,
  effects: Effects,
  ok: State,
  nok: State,
  type?: TokenType | null | undefined
): State {
  return factory(effects, ok, nok, token(type))
}

export default factoryIdentifier
