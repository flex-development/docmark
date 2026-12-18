/**
 * @file Interfaces - ConstructRecord
 * @module docmark-util-types/interfaces/ConstructRecord
 */

import type {
  CodePoint,
  ConstructPack
} from '@flex-development/docmark-util-types'

/**
 * An object containing several construct mapped from their initial codes.
 */
interface ConstructRecord {
  /**
   * Try tokenizing constructs that start with the specified character code.
   *
   * @see {@linkcode CodePoint}
   * @see {@linkcode ConstructPack}
   */
  [code: CodePoint]: ConstructPack | null | undefined

  /**
   * Try tokenizing constructs that start with any character code.
   *
   * @see {@linkcode ConstructPack}
   */
  null?: ConstructPack | null | undefined
}

export type { ConstructRecord as default }
