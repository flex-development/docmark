/**
 * @file Test Utilities - fixLineSuffixes
 * @module docmark/tests/utils/fixLineSuffixes
 */

import { tt } from '@flex-development/docmark-util-symbol'
import type {
  Chunk,
  Event,
  ParseContext,
  Point,
  Token,
  TokenizeContext
} from 'micromark-util-types'

/**
 * Correct line suffix positions in a `micromark` parser.
 *
 * When a line suffix spans an entire data token, `micromark` can assign an
 * incorrect chunk-relative start position to the reclassified token.
 *
 * The original start position is captured before suffix resolution and
 * restored afterwards if the inherited off-by-one error is detected.
 *
 * @see https://github.com/micromark/micromark/blob/4.0.3/packages/micromark/dev/lib/initialize/text.js
 *
 * @this {void}
 *
 * @param {ParseContext} parser
 *  The markdown parser
 * @return {ParseContext}
 *  The updated parser
 */
function fixLineSuffixes(this: void, parser: ParseContext): ParseContext {
  /**
   * The original `text` tokenizer factory.
   *
   * @const {ParseContext['text']} text
   */
  const text: ParseContext['text'] = parser.text

  parser.text = create
  return parser

  /**
   * Create a text tokenizer with line suffix position correction.
   *
   * @this {void}
   *
   * @param {Omit<Point, '_bufferIndex' | '_index'> | undefined} [from]
   *  Where to start the tokenizer
   * @return {TokenizeContext}
   *  The new tokenization context
   */
  function create(
    this: void,
    from?: Omit<Point, '_bufferIndex' | '_index'> | undefined
  ): TokenizeContext {
    /**
     * The text tokenization context.
     *
     * @const {TokenizeContext} self
     */
    const self: TokenizeContext = text(from)

    /**
     * Map where each key is `data` token
     * and each value its the original start {@linkcode Point}.
     *
     * @const {Map<Token, Point>} starts
     */
    const starts: Map<Token, Point> = new Map()

    /**
     * The original `sliceStream` method.
     *
     * @const {TokenizeContext['sliceStream']} slicer
     */
    const slicer: TokenizeContext['sliceStream'] = self.sliceStream.bind(self)

    /**
     * The original `write` method.
     *
     * @const {TokenizeContext['write']} writer
     */
    const writer: TokenizeContext['write'] = self.write.bind(self)

    self.sliceStream = sliceStream
    self.write = write

    return self

    /**
     * Get the chunks spanning a token.
     *
     * Capture the start point of a data token before it can be mutated by
     * the line suffix resolver.
     *
     * @this {void}
     *
     * @param {Token} token
     *  The token
     * @return {Chunk[]}
     *  The chunks spanning `token`
     */
    function sliceStream(this: void, token: Token): Chunk[] {
      if (token.type === tt.data) starts.set(token, { ...token.start })
      return slicer(token)
    }

    /**
     * Write chunks and correct reclassified data token positions.
     *
     * @this {void}
     *
     * @param {Chunk[]} chunks
     *  The chunks to write
     * @return {Event[]}
     *  The list of events
     */
    function write(this: void, chunks: Chunk[]): Event[] {
      /**
       * The list of events.
       *
       * @const {Event[]} events
       */
      const events: Event[] = writer(chunks)

      // correct start positions of reclassified data tokens.
      for (const [token, start] of starts) {
        if (
          (
            token.type === tt.lineSuffix ||
            token.type === tt.hardBreakTrailing
          ) &&
          token.start.line === start.line &&
          token.start.column === start.column &&
          token.start.offset === start.offset &&
          token.start._index === start._index - 1 &&
          token.start._bufferIndex === -1
        ) {
          token.start = { ...start }
        }
      }

      starts.clear() // discard captured positions.
      return events
    }
  }
}

export default fixLineSuffixes
