/**
 * @file Interfaces - Options
 * @module docmark/interfaces/Options
 */

import type {
  ContentType,
  ParseOptions,
  PreprocessOptions
} from '@flex-development/docmark-util-types'

/**
 * Options for creating an event stream.
 *
 * @see {@linkcode ParseOptions}
 * @see {@linkcode PreprocessOptions}
 */
interface Options extends ParseOptions, PreprocessOptions {
  /**
   * The content type of the parser to run.
   *
   * @see {@linkcode ContentType}
   *
   * @default constants.contentTypeComments
   */
  contentType?: ContentType | null | undefined
}

export type { Options as default }
