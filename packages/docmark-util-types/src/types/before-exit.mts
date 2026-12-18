/**
 * @file Type Aliases - BeforeExit
 * @module docmark-util-types/types/BeforeExit
 */

import type {
  Token,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Do something before `exit`ing a token.
 *
 * @see {@linkcode TokenizeContext}
 * @see {@linkcode Token}
 *
 * @this {TokenizeContext}
 *
 * @param {Token} token
 *  The token to be closed
 * @return {undefined}
 */
type BeforeExit = (this: TokenizeContext, token: Token) => undefined

export type { BeforeExit as default }
