/**
 * @file Interfaces - ParseOptions
 * @module docmark-util-types/interfaces/ParseOptions
 */

import type {
  CodeCheck,
  CodePoint,
  ContentType,
  CreateExtensions,
  Extensions,
  FinalizeContext,
  InitialConstruct,
  InitialConstructs,
  Point
} from '@flex-development/docmark-util-types'

/**
 * Configuration object defining how to parse.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface ParseOptions {
 *      filename?: string | null | undefined
 *    }
 *  }
 */
interface ParseOptions {
  /**
   * Check if a character code represents a stream break.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').streamBreak
   */
  break?: CodeCheck | null | undefined

  /**
   * The stream break code returned by lookahead when no further chunks are
   * available and end of stream has not been reached.
   *
   * @see {@linkcode CodePoint}
   *
   * @default codes.break
   */
  breakcode?: CodePoint | null | undefined

  /**
   * The namespace of the debug logger.
   *
   * @default 'docmark'
   */
  debug?: string | null | undefined

  /**
   * Check if a character code represents a line ending.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').eol
   */
  eol?: CodeCheck | null | undefined

  /**
   * A syntax extension, a collection of syntax extensions,
   * or a factory function.
   *
   * @see {@linkcode CreateExtensions}
   * @see {@linkcode Extensions}
   */
  extensions?: CreateExtensions | Extensions | null | undefined

  /**
   * Finalize the tokenization context.
   *
   * @see {@linkcode FinalizeContext}
   */
  finalizeContext?: FinalizeContext | null | undefined

  /**
   * The point before the first character in the content.
   *
   * Token positions will be relative to this point unless overridden
   * when creating a tokenizer.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: Point | null | undefined

  /**
   * Record where each key is {@linkcode ContentType}
   * and each value is an {@linkcode InitialConstruct} override.
   */
  initializers?: Partial<InitialConstructs> | null | undefined
}

export type { ParseOptions as default }
