/**
 * @file Interfaces - TokenizeContext
 * @module docmark-util-types/interfaces/TokenizeContext
 */

import type {
  Check,
  Code,
  CodeCheck,
  Construct,
  ContainerState,
  ContentType,
  CreateToken,
  DefineSkip,
  Event,
  Hooks,
  Interrupt,
  Now,
  ParseContext,
  SerializeChunks,
  SliceSerialize,
  SliceStream,
  Write
} from '@flex-development/docmark-util-types'
import type { Debugger } from 'debug'

/**
 * Context object to assist with tokenizing syntax constructs.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface TokenizeContext {
 *      field?: string | undefined
 *    }
 *  }
 */
interface TokenizeContext {
  /**
   * Whether trailing whitespace is sensitive and allowed when tokenizing `text`
   * or `string` content.\
   * Normally, trailing spaces and tabs are dropped.
   */
  _contentTypeTextTrailing?: boolean | undefined

  /**
   * Whether the tokenizer is tokenizing the first content of a list item
   * construct.
   *
   * > 👉 **Note**: Shared with `micromark-extension-gfm-task-list-item`.
   */
  _gfmTasklistFirstContentOfListItem?: boolean | undefined

  /**
   * Check if a character code represents a stream break.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default
   *  import('@flex-development/mark-util-character').streamBreak
   */
  break: CodeCheck

  /**
   * Whether a speculative {@linkcode Check} is being ran.
   */
  check?: boolean | null | undefined

  /**
   * The current character code.
   *
   * @see {@linkcode Code}
   */
  code: Code

  /**
   * Whether concrete markdown was detected.
   *
   * Concrete constructs cannot be interrupted by other constructs.
   */
  concrete?: boolean | null | undefined

  /**
   * Shared state set when parsing containers.
   *
   * Containers are parsed in separate phases:
   * their first line (`tokenize`), continued lines (`continuation.tokenize`),
   * and finally `exit`.
   * This record can be used to store information between these hooks.
   *
   * @see {@linkcode ContainerState}
   */
  containerState?: ContainerState | null | undefined

  /**
   * The content type the tokenizer deals with.
   *
   * @see {@linkcode ContentType}
   *
   * @readonly
   */
  readonly contentType: ContentType

  /**
   * The current construct.
   *
   * Constructs that are not `partial` are set here.
   *
   * @see {@linkcode Construct}
   */
  currentConstruct?: Construct | null | undefined

  /**
   * The debug logger.
   *
   * @see {@linkcode Debugger}
   *
   * @readonly
   */
  readonly debug: Debugger

  /**
   * Define a skip.
   *
   * As containers (comment lines, block quotes, lists), "nibble" a prefix from
   * the margins, where a line starts after that prefix can be defined here.
   *
   * When the tokenizer moves after consuming a line ending corresponding to
   * the line number in the given point, the tokenizer shifts past the prefix
   * based on the column in the shifted point.
   *
   * @see {@linkcode DefineSkip}
   */
  defineSkip: DefineSkip

  /**
   * Check whether a character code represents a line ending.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default
   *  import('@flex-development/mark-util-character').eol
   */
  eol: CodeCheck

  /**
   * The current list of events.
   *
   * @see {@linkcode Event}
   */
  events: Event[]

  /**
   * The record of lifecycle hooks.
   *
   * @see {@linkcode Hooks}
   */
  hooks: Hooks

  /**
   * Whether a construct is interrupting.
   *
   * For example, in markdown:
   *
   * ```markdown
   * a
   * # b
   * ```
   *
   * At `2:1` there is an interruption.
   *
   * @see {@linkcode Interrupt}
   */
  interrupt?: boolean | null | undefined

  /**
   * Whether to error on empty tokens.
   *
   * > 👉 **Note**: Error only thrown with `development` export condition.
   *
   * @see https://github.com/wooorm/devlop#okvalue-message
   */
  noEmptyTokens?: boolean | null | undefined

  /**
   * Get the current place in the content.
   *
   * @see {@linkcode Now}
   */
  now: Now

  /**
   * The relevant parsing context.
   *
   * Tokenizers typically deal with one content type.\
   * The parser is the object dealing with it all.
   *
   * @see {@linkcode ParseContext}
   */
  parser: ParseContext

  /**
   * The previous character code.
   *
   * @see {@linkcode Code}
   */
  previous: Code

  /**
   * Stringify a slice of chunks.
   *
   * @see {@linkcode SerializeChunks}
   */
  serializeChunks: SerializeChunks

  /**
   * Get the text that spans a token (or location).
   *
   * @see {@linkcode SliceSerialize}
   */
  sliceSerialize: SliceSerialize

  /**
   * Get the chunks that span a token (or location).
   *
   * @see {@linkcode SliceStream}
   */
  sliceStream: SliceStream

  /**
   * The token factory.
   *
   * @see {@linkcode CreateToken}
   */
  token: CreateToken

  /**
   * Write a slice of chunks.
   *
   * The eos code (`null`) can be used to signal the end of the stream.
   *
   * @see {@linkcode Write}
   */
  write: Write
}

export type { TokenizeContext as default }
