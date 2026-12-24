/**
 * @file subtokenize
 * @module docmark-util-subtokenize/subtokenize
 */

import type { ContentType, Event } from '@flex-development/docmark-util-types'
import * as mark from '@flex-development/mark-util-subtokenize'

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
 * Chunk tokens whose content types do not have a corresponding tokenizer
 * factory in their parsing context are skipped.\
 * For example, `chunkLanguage` tokens remain in the event stream when no source
 * language parser is provided.
 *
 * The algorithm has three phases:
 *
 * 1. Feed linked chunk tokens to a child tokenizer
 * 2. Determine which child events belong to each linked token
 * 3. Replace `chunk*` events with their corresponding child events
 *
 * Chunk tokens must occur as adjacent `enter` and `exit` event pairs.\
 * Their `type` must match the expression `/^chunk[\dA-Z]/`.\
 * Linked chunk tokens must occur in source order and belong to the same parent
 * chunk stream.
 *
 * By default, linked chunks on the same line must be contiguous.\
 * When excluding content within a line, a new linked chain must be started
 * after the excluded content.\
 * Gaps at boundaries, such as excluded line prefixes, are accounted for by
 * defining the child tokenizer's skip points.
 *
 * A child tokenizer is created when needed, or reused if one has already been
 * attached to the first chunk token.
 * Chunks with an attached tokenizer are assumed to have already been written to
 * the child tokenizer.
 *
 * > 👉 **Note**: Mutates `events`.\
 * > The child tokenizer's event list is cleared after its events are reconciled
 * > into the parent event stream.
 *
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {boolean}
 *  Whether no embedded content was processed
 */
function subtokenize(this: void, events: Event[]): boolean {
  return mark.subtokenize(events)
}
