/**
 * @file Type Aliases - AfterRestore
 * @module docmark-util-types/types/AfterRestore
 */

import type { TokenizeContext } from '@flex-development/docmark-util-types'

/**
 * Do something after restoring state.
 *
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @return {undefined}
 */
type AfterRestore = (this: TokenizeContext) => undefined

export type { AfterRestore as default }
