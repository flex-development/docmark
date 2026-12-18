/**
 * @file Type Aliases - AfterStore
 * @module docmark-util-types/types/AfterStore
 */

import type { TokenizeContext } from '@flex-development/docmark-util-types'

/**
 * Do something after storing state.
 *
 * @see {@linkcode TokenizeContext}
 *
 * @this {TokenizeContext}
 *
 * @return {undefined}
 */
type AfterStore = (this: TokenizeContext) => undefined

export type { AfterStore as default }
