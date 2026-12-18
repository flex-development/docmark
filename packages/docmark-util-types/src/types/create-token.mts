/**
 * @file Type Aliases - CreateToken
 * @module docmark-util-types/types/CreateToken
 */

import type {
  Token,
  TokenInfo,
  TokenType
} from '@flex-development/docmark-util-types'

/**
 * Create a new token.
 *
 * @see {@linkcode TokenInfo}
 * @see {@linkcode TokenType}
 * @see {@linkcode Token}
 *
 * @this {void}
 *
 * @param {TokenType} type
 *  The token type
 * @param {TokenInfo | null | undefined} [info]
 *  The token info
 * @return {Token}
 *  The new token
 */
type CreateToken = (
  this: void,
  type: TokenType,
  info?: TokenInfo | null | undefined
) => Token

export type { CreateToken as default }
