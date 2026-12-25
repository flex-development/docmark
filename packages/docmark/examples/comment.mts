/**
 * @file Examples - comment
 * @module docmark/examples/comment
 */

import { docmark } from '@flex-development/docmark'
import { constants } from '@flex-development/docmark-util-symbol'
import type { Event, Value } from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * The value to parse.
 *
 * @const {Value} value
 */
const value: Value = 'Tokenize **comment content**.'

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(value, {
  contentType: constants.contentTypeComment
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

  console.dir([event, token], {
    breakLength: 100,
    depth: 5,
    numericSeparator: true
  })
}
