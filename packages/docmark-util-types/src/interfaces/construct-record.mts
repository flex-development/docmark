/**
 * @file Interfaces - ConstructRecord
 * @module docmark-util-types/interfaces/ConstructRecord
 */

import type {
  CodePoint,
  ConstructPack
} from '@flex-development/docmark-util-types'

/**
 * Several constructs, mapped from their initial codes.
 */
interface ConstructRecord {
  /**
   * The constructs to try for the specified initial character code.
   *
   * @see {@linkcode CodePoint}
   * @see {@linkcode ConstructPack}
   */
  [code: CodePoint]: ConstructPack | null | undefined

  /**
   * The constructs to try for any initial character code.
   *
   * @see {@linkcode ConstructPack}
   */
  null?: ConstructPack | null | undefined
}

export type { ConstructRecord as default }
