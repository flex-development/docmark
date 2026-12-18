/**
 * @file Type Aliases - AfterEnter
 * @module docmark-util-types/types/AfterEnter
 */

import type {
  Token,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Do something after `enter`ing a token.
 *
 * @see {@linkcode TokenizeContext}
 * @see {@linkcode Token}
 *
 * @this {TokenizeContext}
 *
 * @param {Token} token
 *  The open token
 * @return {undefined}
 */
type AfterEnter = (this: TokenizeContext, token: Token) => undefined

export type { AfterEnter as default }
