/**
 * @file Interfaces - Options
 * @module docmark-factory-space/interfaces/Options
 */

import type {
  CodeCheck,
  State,
  TokenFields,
  TokenType
} from '@flex-development/docmark-util-types'

/**
 * Options for tokenizing whitespace.
 */
interface Options {
  /**
   * The fields to apply to the emitted token.
   *
   * @see {@linkcode TokenFields}
   */
  fields?: TokenFields | null | undefined

  /**
   * The maximum number of whitespace codes to consume (exclusive).
   *
   * A value of `0`, `null`, or `undefined` imposes no limit.
   */
  max?: number | null | undefined

  /**
   * The failed tokenization state.
   *
   * This state is switched to when
   * the initial character code cannot be matched.\
   * If omitted, the successful tokenization state is used instead.
   *
   * @see {@linkcode State}
   */
  nok?: State | null | undefined

  /**
   * The whitespace matcher.
   *
   * The end-of-stream code cannot be matched.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').whitespace
   */
  test?: CodeCheck | null | undefined

  /**
   * The token type to capture whitespace as.
   *
   * If omitted, whitespace will be captured without emitting a token.
   *
   * @see {@linkcode TokenType}
   */
  type?: TokenType | null | undefined
}

export type { Options as default }
