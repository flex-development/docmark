/**
 * @file Type Aliases - Extensions
 * @module docmark-util-types/types/Extensions
 */

import type { Extension } from '@flex-development/docmark-util-types'
import type { List } from '@flex-development/mark/core'

/**
 * A syntax extension or a collection of syntax extensions.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode List}
 */
type Extensions = Extension | List<Extension>

export type { Extensions as default }
