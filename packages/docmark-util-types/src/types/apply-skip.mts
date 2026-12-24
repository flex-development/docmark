/**
 * @file Type Aliases - ApplySkip
 * @module docmark-util-types/types/ApplySkip
 */

import type { Code } from '@flex-development/docmark-util-types'

/**
 * Apply a registered skip point to the current place, if applicable.
 *
 * @see {@linkcode Code}
 *
 * @this {void}
 *
 * @param {Code | undefined} [code]
 *  The character code being consumed
 * @return {undefined}
 */
type ApplySkip = (this: void, code?: Code | undefined) => undefined

export type { ApplySkip as default }
