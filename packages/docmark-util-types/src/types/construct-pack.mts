/**
 * @file Type Aliases - ConstructPack
 * @module docmark-util-types/types/ConstructPack
 */

import type { Construct } from '@flex-development/docmark-util-types'

/**
 * A `docmark` or `micromark` construct, or a list of constructs.
 *
 * @see {@linkcode Construct}
 */
type ConstructPack = Construct | Construct[]

export type { ConstructPack as default }
