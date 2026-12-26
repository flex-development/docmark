/**
 * @file Interfaces - Options
 * @module docmark-factory-block/interfaces/Options
 */

import type {
  AllowIndentedLines,
  Construct,
  ContinuableConstruct,
  CreateFields,
  CreateMarkersPack,
  FinalizeConstruct,
  MarkersPack,
  SkipComment,
  TokenFields
} from '@flex-development/docmark-util-types'
import type { whitespace } from '@flex-development/mark-util-character'

/**
 * Options for creating a block comment construct.
 */
interface Options {
  /**
   * Whether continued lines can be indented in lieu of an explicit line marker,
   * or a function that returns a boolean indicating as such.
   *
   * A continued line is any line after the first line of an active comment.\
   * When indented syntax is enabled, the line marker for a continued line is
   * any character code satisfying the {@linkcode whitespace} predicate.
   *
   * Indented continuation is only enabled when a line marker is configured.
   * Leading comment padding is aligned with the middle of the current
   * comment opener.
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
   * > block comment.\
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
   * Finalize the block comment construct.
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
   * The markers configuration, or a function that returns the configuration.
   *
   * Factory functions are called with the current tokenization context when the
   * comment opener is attempted.
   *
   * Block comment openers must contain at least two (`2`) character codes.
   *
   * @see {@linkcode CreateMarkersPack}
   * @see {@linkcode MarkersPack}
   */
  markers: CreateMarkersPack | MarkersPack

  /**
   * Check whether block comment recognition
   * should be skipped at the current position.
   *
   * Returning `true` causes the construct to fail before entering a `comment`
   * token or consuming any character codes.
   *
   * @see {@linkcode SkipComment}
   */
  skipComment?: SkipComment | null | undefined
}

export type { Options as default }
