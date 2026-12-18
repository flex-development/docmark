/**
 * @file Type Aliases - BeforeRestore
 * @module docmark-util-types/types/BeforeRestore
 */

import type { TokenizeContext } from '@flex-development/docmark-util-types'

/**
 * Do something before restoring state.
 *
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @return {undefined}
 */
type BeforeRestore = (this: TokenizeContext) => undefined

export type { BeforeRestore as default }
