/**
 * @file Interfaces - TokenizeContext
 * @module docmark-util-types/interfaces/TokenizeContext
 */

import type {
  Check,
  Code,
  CodeCheck,
  Construct,
  ConstructRecord,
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
 * Context object representing the state and operations of a tokenizer.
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
   * @default import('@flex-development/mark-util-character').streamBreak
   */
  break: CodeCheck

  /**
   * Whether a speculative {@linkcode Check} is in progress.
   */
  check?: boolean | null | undefined

  /**
   * The current character code.
   *
   * When a {@linkcode State} function executes, `code` represents the code
   * passed to that state.\
   * After consumption, `code` represents the next available code or appropriate
   * stream sentinel.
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
   * Containers are typically parsed in separate phases:\
   * first line (`tokenize`), continued lines (`continuation.tokenize`),
   * and finally `exit`.\
   * This record can be used to store information between these hooks.
   *
   * @see {@linkcode ContainerState}
   */
  containerState?: ContainerState | null | undefined

  /**
   * The content type being tokenized.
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
   * Register a skip point.
   *
   * Skip points allow normalized content to retain original source positions
   * when line prefixes are excluded from the tokenizer input.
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
   * Whether a construct is being tried as an interruption.
   *
   * For example, in markdown:
   *
   * ```markdown
   * a
   * # b
   * ```
   *
   * The heading interrupts the paragraph at `2:1`.
   *
   * @see {@linkcode Interrupt}
   */
  interrupt?: boolean | null | undefined

  /**
   * Whether the position of the tokenizer moves forward at stream breaks.
   */
  moveOnBreak?: boolean | null | undefined

  /**
   * Whether empty tokens are disallowed.
   *
   * > 👉 **Note**: Error only thrown with `development` export condition.
   *
   * @see https://github.com/wooorm/devlop#okvalue-message
   */
  noEmptyTokens?: boolean | null | undefined

  /**
   * Whether to skip the automatic call to {@linkcode Construct.previous} when
   * trying a construct.
   */
  noPrevious?: boolean | null | undefined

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
   * The parser provides methods for creating tokenizers for registered content
   * types, as well as a fully normalized syntax extension with a
   * {@linkcode ConstructRecord} for each content type.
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
   * Serialize a list of chunks.
   *
   * @see {@linkcode SerializeChunks}
   */
  serializeChunks: SerializeChunks

  /**
   * Serialize the chunks spanning the specified range.
   *
   * @see {@linkcode SliceSerialize}
   */
  sliceSerialize: SliceSerialize

  /**
   * Get the chunks spanning the specified range.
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
   * Write content to the tokenizer.
   *
   * The eos code (`null`) can be used to signal the end of the stream.
   *
   * @see {@linkcode Write}
   */
  write: Write
}

export type { TokenizeContext as default }
