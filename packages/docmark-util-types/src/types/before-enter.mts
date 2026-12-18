/**
 * @file Type Aliases - BeforeEnter
 * @module docmark-util-types/types/BeforeEnter
 */

import type {
  TokenFields,
  TokenizeContext,
  TokenType
} from '@flex-development/docmark-util-types'

/**
 * Do something before `enter`ing a token.
 *
 * @see {@linkcode TokenFields}
 * @see {@linkcode TokenType}
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @param {TokenType} type
 *  The token type
 * @param {TokenFields} fields
 *  The token fields
 * @return {undefined}
 */
type BeforeEnter = (
  this: TokenizeContext,
  type: TokenType,
  fields: TokenFields
) => undefined

export type { BeforeEnter as default }
