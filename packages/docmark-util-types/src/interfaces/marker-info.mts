/**
 * @file Interfaces - MarkerInfo
 * @module docmark-util-types/interfaces/MarkerInfo
 */

import type {
  CodeCheck,
  Marker,
  TokenFields,
  TokenType
} from '@flex-development/docmark-util-types'

/**
 * Info about how to tokenize a {@linkcode Marker}.
 */
interface MarkerInfo {
  /**
   * The character code to consume, the character code matcher,
   * or `true` to match any character code except end of stream.
   *
   * @see {@linkcode CodeCheck}
   * @see {@linkcode Marker}
   */
  code: CodeCheck | Marker | true

  /**
   * The fields to attach to the emitted token.
   *
   * @see {@linkcode TokenFields}
   */
  fields?: TokenFields | null | undefined

  /**
   * Whether the marker is optional.
   *
   * If `true`, an unexpected code successfully terminates the marker sequence.
   */
  optional?: boolean | null | undefined

  /**
   * The token type to emit
   * when a character code matching {@linkcode code} is consumed.
   *
   * If `null`, the matching code is consumed without emitting a token.
   *
   * @see {@linkcode TokenType}
   *
   * @default tt.commentMarker
   */
  type?: TokenType | null | undefined
}

export type { MarkerInfo as default }
