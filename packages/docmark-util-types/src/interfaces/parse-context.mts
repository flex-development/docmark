/**
 * @file Interfaces - ParseContext
 * @module docmark-util-types/interfaces/ParseContext
 */

import type {
  Create,
  FullNormalizedExtension,
  Lazy
} from '@flex-development/docmark-util-types'

/**
 * Context object to assist with parsing.
 *
 * The context object contains functions for creating tokenization contexts for
 * registered content types, as well as the full, normalized syntax extension
 * used during tokenization.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface ParseContext {
 *      lang?: Language | undefined
 *    }
 *  }
 */
interface ParseContext {
  /**
   * Whether a comment is active.
   */
  activeComment?: boolean | null | undefined

  /**
   * Whether the current line is blank.
   */
  atBlankLine?: boolean | null | undefined

  /**
   * Create a comment content parser.
   *
   * @see {@linkcode Create}
   */
  comment: Create

  /**
   * Create a comment parser.
   *
   * > 👉 **Note**: Alias for {@linkcode source}.\
   * > Users who do not need source language integration may prefer to use this
   * > field instead of `source` purely for the sake of readability.
   *
   * @see {@linkcode Create}
   */
  comments: Create

  /**
   * The full, normalized syntax extension.
   *
   * @see {@linkcode FullNormalizedExtension}
   */
  constructs: FullNormalizedExtension

  /**
   * Create a markdown content parser.
   *
   * @see {@linkcode Create}
   */
  content: Create

  /**
   * The list of defined markdown identifiers.
   */
  defined: string[]

  /**
   * Create a markdown document parser.
   *
   * @see {@linkcode Create}
   */
  document: Create

  /**
   * Create a markdown flow parser.
   *
   * @see {@linkcode Create}
   */
  flow: Create

  /**
   * Whether a comment was just entered.
   */
  freshComment?: boolean | null | undefined

  /**
   * Whether a comment region was just entered.
   */
  freshRegion?: boolean | null | undefined

  /**
   * At the `document` level, a record where each key is a line number, and each
   * value is a boolean indicating if the line is lazy (as opposed to the line
   * before it).
   *
   * For example:
   *
   * ```markdown
   * > a
   * b
   * ```
   *
   * L1 is not lazy, but L2 is.
   *
   * @see {@linkcode Lazy}
   */
  lazy: Lazy

  /**
   * Whether the previous line is blank.
   */
  previousBlankLine?: boolean | null | undefined

  /**
   * Whether a comment is not allowed at the current position.
   */
  skipComment?: boolean | null | undefined

  /**
   * Whether a comment summary is not allowed.
   */
  skipSummary?: boolean | null | undefined

  /**
   * Create a source content parser.
   *
   * @see {@linkcode Create}
   */
  source: Create

  /**
   * Create a markdown string parser.
   *
   * @see {@linkcode Create}
   */
  string: Create

  /**
   * Create a markdown text parser.
   *
   * @see {@linkcode Create}
   */
  text: Create

  /**
   * Create a type expression parser.
   *
   * @see {@linkcode Create}
   */
  type: Create
}

export type { ParseContext as default }
