/**
 * @file Interfaces - Options
 * @module docmark-factory-line/interfaces/Options
 */

import type {
  AllowIndentedLines,
  Construct,
  ContinuableConstruct,
  CreateFields,
  CreateMarkers,
  FinalizeConstruct,
  Markers,
  SkipComment,
  TokenFields
} from '@flex-development/docmark-util-types'
import type { whitespace } from '@flex-development/mark-util-character'

/**
 * Options for creating a line comment construct.
 */
interface Options {
  /**
   * Whether continued lines can be indented in lieu of explicit line markers,
   * or a function that returns a boolean indicating as such.
   *
   * A continued line is any line after the first line of an active comment.\
   * When indented syntax is enabled, line markers for a continued line are any
   * character codes satisfying the {@linkcode whitespace} predicate.
   *
   * Leading comment padding is aligned with the start of the active comment
   * opener.
   * After alignment, the implicit marker sequence must span at least one
   * whitespace character and may span up to the width of the opener.
   *
   * Functions are called with the current tokenization context after the
   * comment opener has been recognized, before parsing continued lines.
   *
   * @see {@linkcode AllowIndentedLines}
   *
   * @default false
   */
  allowIndentedContinuation?: AllowIndentedLines | boolean | undefined

  /**
   * Additional construct info.
   *
   * > 👉 **Note**: The construct's `continuation` and `tokenize` properties
   * > will be overridden.\
   * > The `exit` hook is called before the factory's `exit` hook exits the
   * > line comment.\
   * > Use {@linkcode finalizeConstruct} to override construct properties after
   * > the factory has initialized them.
   *
   * @see {@linkcode Construct}
   */
  construct?: Partial<Construct> | null | undefined

  /**
   * Additional `comment` token fields,
   * or a function that returns the token fields object.
   *
   * Fields are applied when the token is `enter`ed,
   * before the comment opener is attempted.
   *
   * @see {@linkcode CreateFields}
   * @see {@linkcode TokenFields}
   */
  fields?: CreateFields | TokenFields | null | undefined

  /**
   * Finalize the line comment construct.
   *
   * Functions are called after the factory has initialized the construct's
   * properties and before the construct is returned.
   *
   * The construct may be modified in place.
   *
   * @see {@linkcode ContinuableConstruct}
   * @see {@linkcode FinalizeConstruct}
   */
  finalizeConstruct?: FinalizeConstruct<ContinuableConstruct> | null | undefined

  /**
   * The line markers configuration,
   * or a function that returns the configuration.
   *
   * The configuration is used to recognize the comment opener and explicitly
   * marked continued lines.
   *
   * Factory functions are called with the current tokenization context when the
   * comment opener is attempted.
   *
   * @see {@linkcode CreateMarkers}
   * @see {@linkcode Markers}
   */
  markers: CreateMarkers | Markers

  /**
   * Check whether line comment recognition
   * should be skipped at the current position.
   *
   * Returning `true` causes the construct to fail before entering a `comment`
   * token or consuming any character codes.
   *
   * This function is called when attempting to open a new comment,
   * **not when attempting to continue an active comment**.
   *
   * @see {@linkcode SkipComment}
   */
  skipComment?: SkipComment | null | undefined
}

export type { Options as default }
