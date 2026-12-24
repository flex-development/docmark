/**
 * @file Type Aliases - AfterConsume
 * @module docmark-util-types/types/AfterConsume
 */

import type {
  Code,
  Place,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Do something after a character code is consumed.
 *
 * @see {@linkcode Code}
 * @see {@linkcode Place}
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @param {Code} code
 *  The consumed character code
 * @param {Place} place
 *  The current place in the content
 * @return {undefined}
 */
type AfterConsume = (
  this: TokenizeContext,
  code: Code,
  place: Place
) => undefined

export type { AfterConsume as default }
