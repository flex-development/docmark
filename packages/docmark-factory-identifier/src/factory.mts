/**
 * @file factoryIdentifier
 * @module docmark-factory-identifier/factory
 */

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
 * The first character code must satisfy the `idStart` predicate.\
 * Subsequent character codes must satisfy the `idContinue` predicate.
 *
 * If the first character code is invalid, the `nok` state is switched to,
 * and tokenization fails without consuming the code.\
 * Otherwise, character codes are consumed until the first character code that
 * cannot continue the identifier is reached.\
 * The `ok` state is then switched to, leaving that code unconsumed.
 *
 * When a string token `type` is provided, a token of the specified type
 * spanning the identifier is created.\
 * When `undefined`, an `identifier` token spanning the identifier is created.\
 * When `null`, the identifier is consumed without creating a token.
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
 *  The token type to capture the identifier as.\
 *  If `null`, the identifier is consumed without creating a token.\
 *  If `undefined`, defaults to `tt.identifier`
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
