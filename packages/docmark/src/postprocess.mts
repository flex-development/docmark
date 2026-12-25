/**
 * @file postprocess
 * @module docmark/postprocess
 */

import { subtokenize } from '@flex-development/docmark-util-subtokenize'
import { ev, tt } from '@flex-development/docmark-util-symbol'
import type { Event } from '@flex-development/docmark-util-types'
import { splice } from '@flex-development/mark-util-chunked'
import { ok as assert } from 'devlop'

export default postprocess

/**
 * Postprocess events.
 *
 * This function repeatedly calls {@linkcode subtokenize}
 * until no further embedded content can be tokenized, then resolves containers.
 *
 * End-of-content ({@linkcode tt.eoc}) events preceding the actual end of the
 * event stream are removed.
 *
 * @todo remove trailing blank lines when indented syntax is enabled
 *
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {Event[]}
 *  The list of changed events
 */
function postprocess(this: void, events: Event[]): Event[] {
  while (!subtokenize(events)); // tokenize subtokens.
  resolveContainers(events) // resolve containers.

  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < events.length) {
    assert(events[index], 'expected `events[index]`')
    const [event, token] = events[index]!

    // remove the `eoc` event pack if it isn't the last pack.
    if (
      event === ev.enter &&
      token.type === tt.eoc &&
      events[index + 2] !== undefined
    ) {
      splice(events, index, 2) // drop `enter` and `exit` event.
    }
  }

  return events
}

/**
 * Resolve containers.
 *
 * Trailing line endings and indentation are excluded from containers by
 * moving container exit events ahead of trailing line endings and updating
 * container end positions accordingly.
 *
 * The first trailing line ending is classified as a line ending,
 * whereas subsequent trailing line endings are classified as blank line
 * endings.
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
function resolveContainers(this: void, events: Event[]): Event[] {
  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < events.length) {
    assert(events[index], 'expected `events[index]`')
    const [event, token, self] = events[index]!

    // not exiting a container.
    if (event !== ev.exit || !token._container) continue

    /**
     * The index of the `enter` event for the first trailing line ending,
     * or `-1` if no trailing line ending has been found.
     *
     * @var {number} boundary
     */
    let boundary: number = -1

    /**
     * The index of the event being examined while searching backward for
     * trailing line endings and indentation.
     *
     * @var {number} cursor
     */
    let cursor: number = index

    // locate trailing line endings and indentation.
    while (cursor--) {
      const [kind, token] = events[cursor]!

      if (
        token.type === tt.lineEnding ||
        token.type === tt.lineEndingBlank
      ) {
        if (kind === ev.enter) {
          // subsequent line endings represent blank lines.
          if (boundary !== -1) events[boundary]![1].type = tt.lineEndingBlank

          token.type = tt.lineEnding
          boundary = cursor
        }

        continue
      }

      if (
        token.type !== tt.linePrefix &&
        token.type !== tt.listItemIndent
      ) {
        break
      }
    }

    // no trailing line endings.
    if (boundary < 0) continue

    // fix container end position.
    token.end = { ...events[boundary]![1].start }

    // move container exit ahead of trailing line endings.
    splice(events, index, 1)
    splice(events, boundary, 0, [[event, token, self]])
  }

  return events
}
