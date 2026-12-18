/**
 * @file subtokenize
 * @module docmark-util-subtokenize/subtokenize
 */

import { ev } from '@flex-development/docmark-util-symbol'
import type { ContentType, Event } from '@flex-development/docmark-util-types'
import { subcontent } from '@flex-development/mark-util-subtokenize'
import { ok } from 'devlop'

export default subtokenize

/**
 * Tokenize embedded content.
 *
 * Some tokens declare a {@linkcode ContentType}.\
 * These tokens do not contain fully parsed content themselves.
 * Tokens with a `chunk*` (i.e. `chunkMarkdown`, `chunkDocument`, `chunkFlow`)
 * type and a `contentType` act as containers for another tokenizer.
 *
 * For example:
 *
 * ```text
 * comment
 * └─ chunkComment
 * ```
 *
 * A `chunkComment` token may contain embedded syntax.\
 * This function replaces those chunk tokens with the events produced by their
 * child tokenizer.
 *
 * Linked chunks are handled as one logical stream, but child events are spliced
 * back into the same positions as the original chunk tokens.\
 * This preserves surrounding events such as ones for `commentLinePrefix`.
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {boolean}
 *  Whether subtokens (embedded content) were found
 */
function subtokenize(this: void, events: Event[]): boolean {
  /**
   * Whether subtokens were found.
   *
   * @var {boolean} found
   */
  let found: boolean = false

  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < events.length) {
    ok(events[index], 'expected `events[index]`')
    const [event, token, self] = events[index]!

    // tokenize embedded content.
    if (
      // only `enter` events can introduce embedded content.
      event === ev.enter &&
      // tokens without a content type are already fully tokenized.
      token.contentType &&
      // registered parser required.
      typeof self.parser[token.contentType] !== 'undefined'
    ) {
      subcontent(events, index)
      found = true
      index-- // revisit inserted events, so child chunks are also tokenized.
    }
  }

  return !found
}
