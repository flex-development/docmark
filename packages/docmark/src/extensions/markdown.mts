/**
 * @file Extensions - markdown
 * @module docmark/extensions/markdown
 */

import { codes, constants } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'
import * as commonmark from 'micromark-core-commonmark'
import { string } from '../initialize/text.mts'

/**
 * The markdown syntax extension.
 *
 * @see {@linkcode NormalizedExtension}
 *
 * @internal
 *
 * @const {NormalizedExtension} markdown
 */
const markdown: NormalizedExtension = {
  [constants.contentTypeDocument]: {
    [codes.asterisk]: commonmark.list,
    [codes.plusSign]: commonmark.list,
    [codes.hyphenMinus]: commonmark.list,
    [codes.digit0]: commonmark.list,
    [codes.digit1]: commonmark.list,
    [codes.digit2]: commonmark.list,
    [codes.digit3]: commonmark.list,
    [codes.digit4]: commonmark.list,
    [codes.digit5]: commonmark.list,
    [codes.digit6]: commonmark.list,
    [codes.digit7]: commonmark.list,
    [codes.digit8]: commonmark.list,
    [codes.digit9]: commonmark.list,
    [codes.greaterThan]: commonmark.blockQuote
  },
  [constants.contentTypeFlow]: {
    [codes.numberSign]: commonmark.headingAtx,
    [codes.asterisk]: commonmark.thematicBreak,
    [codes.hyphenMinus]: [commonmark.setextUnderline, commonmark.thematicBreak],
    [codes.lessThan]: commonmark.htmlFlow,
    [codes.equals]: commonmark.setextUnderline,
    [codes.underscore]: commonmark.thematicBreak,
    [codes.graveAccent]: commonmark.codeFenced,
    [codes.tilde]: commonmark.codeFenced
  },
  [constants.contentTypeText]: {
    [codes.carriageReturn]: commonmark.lineEnding,
    [codes.lineFeed]: commonmark.lineEnding,
    [codes.carriageReturnLineFeed]: commonmark.lineEnding,
    [codes.exclamationMark]: commonmark.labelStartImage,
    [codes.ampersand]: commonmark.characterReference,
    [codes.asterisk]: commonmark.attention,
    [codes.lessThan]: [commonmark.autolink, commonmark.htmlText],
    [codes.leftSquareBracket]: commonmark.labelStartLink,
    [codes.backslash]: [commonmark.hardBreakEscape, commonmark.characterEscape],
    [codes.rightSquareBracket]: commonmark.labelEnd,
    [codes.underscore]: commonmark.attention,
    [codes.graveAccent]: commonmark.codeText
  },
  [constants.contentTypeString]: {
    [codes.ampersand]: commonmark.characterReference,
    [codes.backslash]: commonmark.characterEscape
  },
  attentionMarkers: {
    null: [codes.asterisk, codes.underscore]
  },
  contentInitial: {
    [codes.leftSquareBracket]: commonmark.definition
  },
  flowInitial: {
    [codes.horizontalTab]: commonmark.codeIndented,
    [codes.virtualSpace]: commonmark.codeIndented,
    [codes.space]: commonmark.codeIndented
  },
  insideSpan: {
    null: [
      { resolveAll: commonmark.attention.resolveAll },
      { resolveAll: string.resolveAll! }
    ]
  }
} as unknown as NormalizedExtension

export default markdown
