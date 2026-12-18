/**
 * @file Type Aliases - DefineSkip
 * @module docmark-util-types/types/DefineSkip
 */

import type { Place } from '@flex-development/docmark-util-types'

/**
 * Define a skip point.
 *
 * This is useful for defining where a line starts after a prefix.
 *
 * @see {@linkcode Place}
 *
 * @this {void}
 *
 * @param {Place} point
 *  The skip point
 * @return {undefined}
 */
type DefineSkip = (this: void, point: Place) => undefined

export type { DefineSkip as default }
