/**
 * @file Type Aliases - CreateExtensions
 * @module docmark-util-types/types/CreateExtensions
 */

import type { Extensions } from '@flex-development/docmark-util-types'

/**
 * Create a syntax extension or a collection of syntax extensions.
 *
 * @see {@linkcode Extensions}
 *
 * @this {void}
 *
 * @return {Extensions}
 *  The syntax extension, or the collection of extensions
 */
type CreateExtensions = (this: void) => Extensions

export type { CreateExtensions as default }
