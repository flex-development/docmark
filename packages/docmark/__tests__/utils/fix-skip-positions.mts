/**
 * @file Test Utilities - fixSkipPositions
 * @module docmark/tests/utils/fixSkipPositions
 */

import { codes, ev, tt } from '@flex-development/docmark-util-symbol'
import { eol } from '@flex-development/mark-util-character'
import { splice } from '@flex-development/mark-util-chunked'
import { ok } from 'devlop'
import type { Chunk, Event } from 'micromark-util-types'

export default fixSkipPositions

/**
 * Fix positions affected by premature skip application and relocate affected
 * exit events.
 *
 * > 👉 **Note**: Positional corrections should no longer be necessary once
 * > [`micromark/micromark@84cf0ee`][commit] is released.
 *
 * [commit]: https://github.com/micromark/micromark/commit/84cf0ee41a4ca5763dd0784c209962dbb63b18f7
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {Event[]}
 *  The list of changed events
 */
function fixSkipPositions(this: void, events: Event[]): Event[] {
  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < events.length) {
    ok(events[index], 'expected `events[index]`')
    const [event, token, self] = events[index]!

    if (token.type === tt.lineEnding || token.type === tt.lineEndingBlank) {
      // fix end point.
      // tokens representing line endings should end at column `1`,
      // but may not when the token is closed after `defineSkip` is called
      // and a skip is applied.
      if (event === ev.enter && token.end.column !== 1) {
        /**
         * The chunks spanning the current token.
         *
         * @const {Chunk[]} stream
         */
        const stream: Chunk[] = self.sliceStream(token)

        // eol tokens end at column `1`.
        // the offset of eol tokens depends on the actual eol code.
        if (stream.length === 1 && eol(stream[0])) {
          const [code] = stream
          token.end.column = 1
          token.end.offset = token.start.offset
          token.end.offset += code === codes.carriageReturnLineFeed ? 2 : 1
        }
      }
    }

    // fix tokens closed immediately after a line ending.
    if (event === ev.exit && token.type === tt.definitionLabelString) {
      /**
       * The index of the preceding event from the current tokenizer.
       *
       * @var {number} previous
       */
      let previous: number = index

      // move past events from other tokenizers.
      while (--previous >= 0 && events[previous]![2] !== self);

      if (previous < 0 || previous === index - 1) continue

      /**
       * The preceding event from the current tokenizer.
       *
       * @const {Event} preceding
       */
      const preceding: Event = events[previous]!

      /**
       * The event immediately preceding the current event.
       *
       * @const {Event} prefix
       */
      const prefix: Event = events[index - 1]!

      // verify line ending and container prefix boundaries.
      if (
        preceding[0] === ev.exit &&
        (
          preceding[1].type === tt.lineEnding ||
          preceding[1].type === tt.lineEndingBlank
        ) &&
        prefix[0] === ev.exit &&
        (
          prefix[1].type === tt.blockQuotePrefix ||
          prefix[1].type === tt.listItemIndent ||
          prefix[1].type === tt.linePrefix
        ) &&
        token.end.line === preceding[1].end.line &&
        token.end._index === preceding[1].end._index &&
        token.end.offset === prefix[1].end.offset &&
        token.end.offset > preceding[1].end.offset
      ) {
        // fix end point without changing internal stream coordinates.
        token.end = {
          ...token.end,
          column: preceding[1].end.column,
          offset: preceding[1].end.offset
        }

        // move exit event ahead of container prefixes.
        splice(events, previous + 1, 0, splice(events, index, 1))
      }
    }
  }

  return events
}
