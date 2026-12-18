/**
 * @file Type Aliases - BeforeStore
 * @module docmark-util-types/types/BeforeStore
 */

import type { TokenizeContext } from '@flex-development/docmark-util-types'

/**
 * Do something before storing state.
 *
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @return {undefined}
 */
type BeforeStore = (this: TokenizeContext) => undefined

export type { BeforeStore as default }
