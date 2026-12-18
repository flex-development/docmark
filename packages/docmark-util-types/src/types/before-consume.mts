/**
 * @file Type Aliases - BeforeConsume
 * @module docmark-util-types/types/BeforeConsume
 */

import type {
  Code,
  Place,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Do something before a character code is consumed.
 *
 * @see {@linkcode Code}
 * @see {@linkcode Place}
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @param {Code} code
 *  The character code to be consumed
 * @param {Place} place
 *  The current place in the content
 * @return {undefined}
 */
type BeforeConsume = (
  this: TokenizeContext,
  code: Code,
  place: Place
) => undefined

export type { BeforeConsume as default }
