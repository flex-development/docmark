/**
 * @file Type Aliases - ConstructPack
 * @module docmark-util-types/types/ConstructPack
 */

import type { Construct } from '@flex-development/docmark-util-types'

/**
 * A single construct or a writable array of constructs.
 *
 * @see {@linkcode Construct}
 */
type ConstructPack = Construct | Construct[]

export type { ConstructPack as default }
