/**
 * @file Type Aliases - Consume
 * @module docmark-util-types/types/Consume
 */

import type { Code } from '@flex-development/docmark-util-types'

/**
 * Consume a character `code` and advance to the next.
 *
 * @see {@linkcode Code}
 *
 * @this {void}
 *
 * @param {Code} code
 *  The character code to consume
 * @return {undefined}
 */
type Consume = (this: void, code: Code) => undefined

export type { Consume as default }
