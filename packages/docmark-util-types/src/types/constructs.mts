/**
 * @file Type Aliases - Constructs
 * @module docmark-util-types/types/Constructs
 */

import type {
  ConstructPack,
  ConstructRecord
} from '@flex-development/docmark-util-types'

/**
 * A single construct, list of constructs,
 * or several constructs mapped from their initial codes.
 *
 * @see {@linkcode ConstructPack}
 * @see {@linkcode ConstructRecord}
 */
type Constructs = ConstructPack | ConstructRecord

export type { Constructs as default }
