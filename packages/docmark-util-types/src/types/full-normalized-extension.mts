/**
 * @file Type Aliases - FullNormalizedExtension
 * @module docmark-util-types/types/FullNormalizedExtension
 */

import type { Extension } from '@flex-development/docmark-util-types'

/**
 * A full, filtered, and normalized extension,
 * where all properties of {@linkcode Extension} are required and defined.
 */
type FullNormalizedExtension = {
  [K in keyof Extension]-?: NonNullable<Extension[K]>
}

export type { FullNormalizedExtension as default }
