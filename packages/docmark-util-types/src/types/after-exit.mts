/**
 * @file Type Aliases - AfterExit
 * @module docmark-util-types/types/AfterExit
 */

import type {
  Token,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Do something after `exit`ing a token.
 *
 * @see {@linkcode TokenizeContext}
 * @see {@linkcode Token}
 *
 * @this {TokenizeContext}
 *
 * @param {Token} token
 *  The closed token
 * @return {undefined}
 */
type AfterExit = (this: TokenizeContext, token: Token) => undefined

export type { AfterExit as default }
