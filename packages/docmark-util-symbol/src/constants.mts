/**
 * @file constants
 * @module docmark-util-symbol/constants
 */

/**
 * The shared constant value dictionary.
 *
 * Includes protocol constants, configuration defaults, numeric bases,
 * and implementation limits.
 *
 * @enum {number | string}
 */
const constants = {
  addConstructAfter: 'after',
  addConstructBefore: 'before',
  attentionSideAfter: 2,
  attentionSideBefore: 1,
  atxHeadingOpeningFenceSizeMax: 6,
  autolinkDomainSizeMax: 63,
  autolinkSchemeSizeMax: 32,
  cdataOpeningString: 'CDATA[',
  characterGroupPunctuation: 2,
  characterGroupWhitespace: 1,
  characterReferenceDecimalSizeMax: 7,
  characterReferenceHexadecimalSizeMax: 6,
  characterReferenceNamedSizeMax: 31,
  codeFencedSequenceSizeMin: 3,
  commentKindBlock: 'block',
  commentKindHashbang: 'hashbang',
  commentKindLine: 'line',
  commentPaddingSizeMin: 2,
  contentTypeComment: 'comment',
  contentTypeComments: 'comments',
  contentTypeContent: 'content',
  contentTypeDocument: 'document',
  contentTypeExpression: 'expression', // common content type for lang parsers.
  contentTypeFlow: 'flow',
  contentTypeLanguage: 'language',
  contentTypeSource: 'source',
  contentTypeString: 'string',
  contentTypeText: 'text',
  contentTypeType: 'type',
  extensionFieldDisable: 'disable',
  extensionFieldSettings: 'settings',
  hardBreakPrefixSizeMin: 2,
  htmlBasic: 6,
  htmlCdata: 5,
  htmlComment: 2,
  htmlComplete: 7,
  htmlDeclaration: 4,
  htmlInstruction: 3,
  htmlRaw: 1,
  htmlRawSizeMax: 8,
  linkReferenceSizeMax: 999,
  linkResourceDestinationBalanceMax: 32,
  listItemValueSizeMax: 10,
  numericBaseDecimal: 10,
  numericBaseHexadecimal: 0x10,
  tabSize: 4, // tab size used by commonmark.
  thematicBreakMarkerCountMin: 3,
  v8MaxSafeChunkSize: 10_000
} as const

export default constants
