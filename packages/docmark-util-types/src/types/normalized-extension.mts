/**
 * @file Type Aliases - NormalizedExtension
 * @module docmark-util-types/types/NormalizedExtension
 */

import type { Extension } from '@flex-development/docmark-util-types'

/**
 * A filtered, combined syntax extension.
 *
 * The optionality of top-level {@linkcode Extension} properties is preserved,
 * and `null` and `undefined` are excluded from their value types.
 */
type NormalizedExtension = {
  [K in keyof Extension]: Exclude<Extension[K], null | undefined>
}

export type { NormalizedExtension as default }
