/**
 * @file Test Utilities - snapshotEvents
 * @module examples/jaymark/tests/utils/snapshotEvents
 */

import { ev } from '@flex-development/docmark-util-symbol'
import { tt } from '@flex-development/jaymark/symbol'
import type { Event, EventType, Token } from '@flex-development/mark/parse'

/**
 * Get a snapshot-compliant list of events.
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The list of events
 * @return {[EventType, Token][]}
 *  The list of event types and tokens
 */
function snapshotEvents(this: void, events: Event[]): [EventType, Token][] {
  return events.map(([event, token, self]) => {
    if (
      event === ev.enter &&
      token.type !== tt.arrayExpression &&
      token.type !== tt.arrayMarker &&
      token.type !== tt.blockQuotePrefix &&
      token.type !== tt.characterEscape &&
      token.type !== tt.characterReference &&
      token.type !== tt.codeFenced &&
      token.type !== tt.codeFencedFence &&
      token.type !== tt.codeFencedFenceInfo &&
      token.type !== tt.codeIndented &&
      token.type !== tt.codeText &&
      token.type !== tt.comment &&
      token.type !== tt.commentCloser &&
      token.type !== tt.commentLinePrefix &&
      token.type !== tt.commentOpener &&
      token.type !== tt.content &&
      token.type !== tt.eoc &&
      token.type !== tt.emphasis &&
      token.type !== tt.emphasisText &&
      token.type !== tt.escapeMarker &&
      token.type !== tt.definition &&
      token.type !== tt.definitionDestination &&
      token.type !== tt.definitionDestinationRaw &&
      token.type !== tt.definitionDestinationString &&
      token.type !== tt.definitionLabel &&
      token.type !== tt.fieldSeparator &&
      token.type !== tt.hexEscape &&
      token.type !== tt.htmlFlow &&
      token.type !== tt.htmlText &&
      token.type !== tt.htmlTextData &&
      token.type !== tt.inlineTag &&
      token.type !== tt.inlineTagMarker &&
      token.type !== tt.label &&
      token.type !== tt.link &&
      token.type !== tt.listItem &&
      token.type !== tt.listItemPrefix &&
      token.type !== tt.namepath &&
      token.type !== tt.nulEscape &&
      token.type !== tt.numberExpression &&
      token.type !== tt.objectExpression &&
      token.type !== tt.objectMarker &&
      token.type !== tt.objectMember &&
      token.type !== tt.paragraph &&
      token.type !== tt.reference &&
      token.type !== tt.referenceString &&
      token.type !== tt.stringExpression &&
      token.type !== tt.stringMarker &&
      token.type !== tt.strong &&
      token.type !== tt.strongText &&
      token.type !== tt.summary &&
      token.type !== tt.summaryMarker &&
      token.type !== tt.tagName &&
      token.type !== tt.tagNameMarker &&
      token.type !== tt.typeExpression &&
      token.type !== tt.typeMetadata &&
      token.type !== tt.typeMetadataMarker &&
      token.type !== tt.unicodeEscape &&
      token.type !== tt.valueSeparator &&
      !token._container &&
      !token._region &&
      !Object.prototype.hasOwnProperty.call(token, 'value')
    ) {
      token.value = self.sliceSerialize(token)
    }

    Object.defineProperties(token, {
      _tokenizer: { enumerable: false, writable: true },
      next: { enumerable: false, writable: true },
      previous: { enumerable: false, writable: true }
    })

    return [event, token] as const
  })
}

export default snapshotEvents
