/**
 * @file Interfaces - FileLike
 * @module docmark-util-types/interfaces/FileLike
 */

import type { Value } from '@flex-development/docmark-util-types'

/**
 * A file-like structure.
 */
interface FileLike {
  /**
   * The contents of the file.
   *
   * @see {@linkcode Value}
   */
  value: Value
}

export type { FileLike as default }
