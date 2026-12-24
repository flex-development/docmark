/**
 * @file Interfaces - SerializeOptions
 * @module docmark-util-types/interfaces/SerializeOptions
 */

import type { CodeCheck } from '@flex-development/docmark-util-types'

/**
 * Options for serializing chunks.
 */
interface SerializeOptions {
  /**
   * Check if a character code represents a stream break.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').streamBreak
   */
  break?: CodeCheck | null | undefined

  /**
   * How to serialize stream break codes.
   *
   * - `false`: serialize to an empty string
   * - `true`: serialize to a space (` `)
   * - `string`: serialize to the specified string
   * - `null`: fall back to normal chunk serialization
   *
   * @default false
   */
  breaks?: boolean | string | null | undefined

  /**
   * Whether to expand tabs into spaces.
   */
  expandTabs?: boolean | null | undefined
}

export type { SerializeOptions as default }
