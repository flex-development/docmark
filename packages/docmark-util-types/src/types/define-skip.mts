/**
 * @file Type Aliases - DefineSkip
 * @module docmark-util-types/types/DefineSkip
 */

import type { ApplySkip, Place } from '@flex-development/docmark-util-types'

/**
 * Define a skip point.
 *
 * Skip points define where normalized content starts after a line prefix has
 * been excluded from the tokenizer input. This allows the tokenizer to retain
 * the original source positions of that content.
 *
 * > 👉 **Note**: Registering a skip point does not immediately advance the
 * > position of the tokenizer.
 *
 * @see {@linkcode ApplySkip}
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
