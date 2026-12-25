/**
 * @file Examples - comments
 * @module docmark/examples/comments
 */

import { docmark } from '@flex-development/docmark'
import { factoryBlockComment } from '@flex-development/docmark-factory-block'
import {
  chars,
  codes,
  constants,
  ev,
  kind,
  tt
} from '@flex-development/docmark-util-symbol'
import type {
  ContinuableConstruct,
  Event,
  MarkersPack,
  TokenFields,
  TokenizeContext,
  Value
} from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * The block comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @const {ContinuableConstruct} blockComment
 */
const blockComment: ContinuableConstruct = factoryBlockComment({
  construct: {
    /**
     * Determine if any `comment` tokens represent docblocks.
     *
     * @this {void}
     *
     * @param {Event[]} events
     *  The current list of events
     * @return {Event[]}
     *  The list of changed events
     */
    resolve(this: void, events: Event[]): Event[] {
      /**
       * The index of the current event.
       *
       * @var {number} index
       */
      let index: number = -1

      while (++index < events.length) {
        ok(events[index], 'expected `events[index]`')
        const [event, token, self] = events[index]!

        // determine if a block comment represents a documentation comment.
        // the comment opener is available via `containerState`.
        if (
          event === ev.enter &&
          token.type === tt.comment &&
          token.kind === kind.block
        ) {
          ok(self.containerState, 'expected `containerState` inside comment')
          ok(self.containerState.opener, 'expected comment opener token')

          const { opener } = self.containerState

          // a docblock comment opener contains three characters.
          // any other block comment opener contains two characters.
          token.info = opener.end.offset - opener.start.offset === 3
          if (!token.info) delete token.info
        }
      }

      return events
    }
  },

  /**
   * Create a token fields object.
   *
   * @this {TokenizeContext}
   *
   * @return {TokenFields}
   *  The token fields object
   */
  fields(this: TokenizeContext): TokenFields {
    return { info: undefined }
  },

  /**
   * Create a markers configuration.
   *
   * @this {TokenizeContext}
   *
   * @return {MarkersPack}
   *  The markers configuration
   */
  markers(this: TokenizeContext): MarkersPack {
    return {
      closer: [codes.asterisk, codes.slash],
      line: codes.asterisk,
      opener: [
        { code: codes.slash },
        { code: codes.asterisk },
        { code: codes.asterisk, optional: true }
      ]
    }
  }
})

/**
 * The value to parse.
 *
 * @const {Value} value
 */
const value: Value = [
  '/**',
  ' * The block comment construct.',
  ' *',
  ' * This construct is expected to run at the `comments` content level.',
  ' */',
  'const blockComment: ContinuableConstruct = factoryBlockComment(options)'
].join(chars.lf)

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(chars.lf + value, {
  extensions: [
    {
      [constants.contentTypeComments]: {
        [codes.slash]: blockComment
      }
    }
  ]
})

/**
 * The index of the current event.
 *
 * @var {number} index
 */
let index: number = -1

while (++index < events.length) {
  ok(events[index], 'expected `events[index]`')
  const [event, token] = events[index]!

  Object.defineProperties(token, {
    _tokenizer: { enumerable: false, writable: true },
    next: { enumerable: false, writable: true },
    previous: { enumerable: false, writable: true }
  })

  console.dir([event, token], {
    breakLength: 100,
    depth: 5,
    numericSeparator: true
  })
}
