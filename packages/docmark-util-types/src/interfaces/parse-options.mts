/**
 * @file Interfaces - ParseOptions
 * @module docmark-util-types/interfaces/ParseOptions
 */

import type {
  CodeCheck,
  CodePoint,
  ContentType,
  Extension,
  FinalizeContext,
  InitialConstruct,
  InitialConstructs
} from '@flex-development/docmark-util-types'

/**
 * Configuration object defining how to parse.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface ParseOptions {
 *      from?: Point | null | undefined
 *    }
 *  }
 */
interface ParseOptions {
  /**
   * Check if a character code represents a stream break.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default
   *  import('@flex-development/mark-util-character').streamBreak
   */
  break?: CodeCheck | null | undefined

  /**
   * The stream break code.
   *
   * @see {@linkcode CodePoint}
   *
   * @default codes.break
   */
  breakcode?: CodePoint | null | undefined

  /**
   * The name of the debug logger.
   */
  debug?: string | null | undefined

  /**
   * Check if a character code represents a line ending.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default
   *  import('@flex-development/mark-util-character').eol
   */
  eol?: CodeCheck | null | undefined

  /**
   * The list of syntax extensions to apply.
   *
   * @see {@linkcode Extension}
   */
  extensions?: Extension[] | null | undefined

  /**
   * Finalize the tokenization context.
   *
   * @see {@linkcode FinalizeContext}
   */
  finalizeContext?: FinalizeContext | null | undefined

  /**
   * Record where each key is {@linkcode ContentType}
   * and each value is an {@linkcode InitialConstruct} override.
   */
  initializers?: Partial<InitialConstructs> | null | undefined
}

export type { ParseOptions as default }
