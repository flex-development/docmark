/**
 * @file Interfaces - PreprocessOptions
 * @module docmark-util-types/interfaces/PreprocessOptions
 */

import type { CodeCheck } from '@flex-development/docmark-util-types'

/**
 * Options for configuring a preprocessor.
 */
interface PreprocessOptions {
  /**
   * Whether to preserve decoded empty string chunks.
   */
  allowEmptyChunk?: boolean | null | undefined

  /**
   * Check if a character code represents a line ending.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').eol
   */
  eol?: CodeCheck | null | undefined

  /**
   * Whether to ignore byte order marks (BOMs).
   */
  ignoreBOM?: boolean | null | undefined

  /**
   * Whether the `nul` character should be kept or replaced.
   *
   * - `false`: substitute `codes.nul` with `codes.replacementCharacter`
   * - `true` / `null` / `undefined`: `codes.nul` will **not** be replaced
   */
  nul?: boolean | null | undefined

  /**
   * The number of columns represented by a horizontal tab.
   *
   * Use a value of `4` for compatibility with CommonMark tab expansion.
   *
   * @default import('@flex-development/mark-util-symbol').constants.tabSize
   */
  tabSize?: number | null | undefined
}

export type { PreprocessOptions as default }
