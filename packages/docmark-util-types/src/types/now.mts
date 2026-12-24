/**
 * @file Type Aliases - Now
 * @module docmark-util-types/types/Now
 */

import type { Place } from '@flex-development/docmark-util-types'

/**
 * Get the current place in the content.
 *
 * @see {@linkcode Place}
 *
 * @this {void}
 *
 * @return {Place}
 *  The current place in the content
 */
type Now = (this: void) => Place

export type { Now as default }
