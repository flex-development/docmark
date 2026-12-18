/**
 * @file codes
 * @module docmark-util-symbol/codes
 */

/**
 * The character code dictionary.
 *
 * `docmark` works based on character codes.\
 * This module contains constants for the ASCII block and the replacement
 * character.
 *
 * A few codes are handled in a special way, such as line endings (CR, LF,
 * and CR+LF, commonly known as end-of-line: EOLs), as well as tab (horizontal
 * tab) and its expansion based on what column it’s at (virtual space).\
 * As values are preprocessed before handling them, the actual characters LF,
 * CR, and HT are guaranteed to not exist.
 *
 * @see https://codepoints.net
 * @see https://compart.com/en/unicode/category
 *
 * @enum {number | null}
 */
const codes = {
  eos: null, // end of stream
  bos: -1000, // start of stream
  empty: -999, // empty string chunk
  break: -13, // stream break
  carriageReturn: -5, // virtual carriage return (\r)
  lineFeed: -4, // virtual line feed (\n)
  carriageReturnLineFeed: -3, // carriage return + line feed (\r + \n)
  horizontalTab: -2, // virtual horizontal tab (\t)
  virtualSpace: -1, // virtual space
  nul: 0, // \u0000
  soh: 1, // \u0001
  stx: 2, // \u0002
  etx: 3, // \u0003
  eot: 4, // \u0004
  enq: 5, // \u0005
  ack: 6, // \u0006
  bel: 7, // \u0007
  bs: 8, // \u0008
  ht: 9, // \t
  lf: 10, // \n
  vt: 11, // \v
  ff: 12, // \f
  cr: 13, // \r
  so: 14, // \u000e
  si: 15, // \u000f
  dle: 16, // \u0010
  dc1: 17, // \u0011
  dc2: 18, // \u0012
  dc3: 19, // \u0013
  dc4: 20, // \u0014
  nak: 21, // \u0015
  syn: 22, // \u0016
  etb: 23, // \u0017
  can: 24, // \u0018
  em: 25, // \u0019
  sub: 26, // \u001a
  esc: 27, // \u001b
  fs: 28, // \u001c
  gs: 29, // \u001d
  rs: 30, // \u001e
  us: 31, // \u001f
  space: 32, // \u0020
  exclamationMark: 33, // !
  quotationMark: 34, // "
  numberSign: 35, // #
  dollarSign: 36, // $
  percentSign: 37, // %
  ampersand: 38, // &
  apostrophe: 39, // '
  leftParenthesis: 40, // (
  rightParenthesis: 41, // )
  asterisk: 42, // *
  plusSign: 43, // +
  comma: 44, // ,
  hyphenMinus: 45, // -
  dot: 46, // .
  slash: 47, // /
  digit0: 48, // 0
  digit1: 49, // 1
  digit2: 50, // 2
  digit3: 51, // 3
  digit4: 52, // 4
  digit5: 53, // 5
  digit6: 54, // 6
  digit7: 55, // 7
  digit8: 56, // 8
  digit9: 57, // 9
  colon: 58, // :
  semicolon: 59, // ;
  lessThan: 60, // <
  equals: 61, // =
  greaterThan: 62, // >
  questionMark: 63, // ?
  at: 64, // @
  uppercaseA: 65, // A
  uppercaseB: 66, // B
  uppercaseC: 67, // C
  uppercaseD: 68, // D
  uppercaseE: 69, // E
  uppercaseF: 70, // F
  uppercaseG: 71, // G
  uppercaseH: 72, // H
  uppercaseI: 73, // I
  uppercaseJ: 74, // J
  uppercaseK: 75, // K
  uppercaseL: 76, // L
  uppercaseM: 77, // M
  uppercaseN: 78, // N
  uppercaseO: 79, // O
  uppercaseP: 80, // P
  uppercaseQ: 81, // Q
  uppercaseR: 82, // R
  uppercaseS: 83, // S
  uppercaseT: 84, // T
  uppercaseU: 85, // U
  uppercaseV: 86, // V
  uppercaseW: 87, // W
  uppercaseX: 88, // X
  uppercaseY: 89, // Y
  uppercaseZ: 90, // Z
  leftSquareBracket: 91, // [
  backslash: 92, // \
  rightSquareBracket: 93, // ]
  caret: 94, // ^
  underscore: 95, // _
  graveAccent: 96, // `
  lowercaseA: 97, // a
  lowercaseB: 98, // b
  lowercaseC: 99, // c
  lowercaseD: 100, // d
  lowercaseE: 101, // e
  lowercaseF: 102, // f
  lowercaseG: 103, // g
  lowercaseH: 104, // h
  lowercaseI: 105, // i
  lowercaseJ: 106, // j
  lowercaseK: 107, // k
  lowercaseL: 108, // l
  lowercaseM: 109, // m
  lowercaseN: 110, // n
  lowercaseO: 111, // o
  lowercaseP: 112, // p
  lowercaseQ: 113, // q
  lowercaseR: 114, // r
  lowercaseS: 115, // s
  lowercaseT: 116, // t
  lowercaseU: 117, // u
  lowercaseV: 118, // v
  lowercaseW: 119, // w
  lowercaseX: 120, // x
  lowercaseY: 121, // y
  lowercaseZ: 122, // z
  leftCurlyBracket: 123, // {
  verticalLine: 124, // |
  rightCurlyBracket: 125, // }
  tilde: 126, // ~
  del: 127, // \u007f
  nel: 133, // \u0085
  nbsp: 160, // \u00a0
  invertedExclamationMark: 161, // ¡
  centSign: 162, // ¢
  poundSign: 163, // £
  currencySign: 164, // ¤
  yenSign: 165, // ¥
  sectionSign: 167, // §
  diaeresis: 168, // ¨
  feminineOrdinalIndicator: 170, // ª
  degreeSign: 176, // °
  plusMinusSign: 177, // ±
  superscriptDigit2: 178, // ²
  superscriptDigit3: 179, // ³
  acuteAccent: 180, // ´
  pilcrowSign: 182, // ¶
  middleDot: 183, // ·
  superscriptDigit1: 185, // ¹
  masculineOrdinalIndicator: 186, // º
  invertedQuestionMark: 191, // ¿
  acuteUppercaseA: 193, // Á
  acuteUppercaseE: 201, // É
  acuteUppercaseI: 205, // Í
  tildeUppercaseN: 209, // Ñ
  acuteUppercaseO: 211, // Ó
  multiplicationSign: 215, // ×
  acuteUppercaseU: 218, // Ú
  diaeresisUppercaseU: 220, // Ü
  acuteLowercaseA: 225, // á
  acuteLowercaseE: 233, // é
  acuteLowercaseI: 237, // í
  tildeLowercaseN: 241, // ñ
  acuteLowercaseO: 243, // ó
  divisionSign: 247, // ÷
  acuteLowercaseU: 250, // ú
  diaeresisLowercaseU: 252, // ü
  diaeresisLowercaseY: 255, // ÿ
  diaeresisUppercaseY: 376, // Ÿ
  modifierPrime: 697, // ʹ
  modifierDoublePrime: 698, // ʺ
  modifierApostrophe: 700, // ʼ
  doubleAcuteAccent: 733, // ˝
  modifierDoubleApostrophe: 750, // ˮ
  oghamSpaceMark: 5760, // \u1680
  enquad: 8192, // \u2000
  emquad: 8193, // \u2001
  ensp: 8194, // \u2002
  emsp: 8195, // \u2003
  threePerEmSpace: 8196, // \u2004
  fourPerEmSpace: 8197, // \u2005
  sixPerEmSpace: 8198, // \u2006
  figureSpace: 8199, // \u2007
  punctuationSpace: 8200, // \u2008
  thinSpace: 8201, // \u2009
  hairSpace: 8202, // \u200a
  zwsp: 8203, // \u200b
  zwnj: 8204, // \u200c
  zwj: 8205, // \u200d
  hyphen: 8208, // ‐
  endash: 8211, // –
  emdash: 8212, // —
  ls: 8232, // \u2028
  ps: 8233, // \u2029
  nnbsp: 8239, // \u202f
  undertie: 8255, // ‿
  characterTie: 8256, // ⁀
  doubleQuestionMark: 8263, // \u2047
  reversedPilcrowSign: 8267, // ⁋
  invertedUndertie: 8276, // ⁔
  mmsp: 8287, // \u205f
  wordJoiner: 8288, // \u2060
  superscriptDigit0: 8304, // ⁰
  superscriptDigit4: 8308, // ⁴
  superscriptDigit5: 8309, // ⁵
  superscriptDigit6: 8310, // ⁶
  superscriptDigit7: 8311, // ⁷
  superscriptDigit8: 8312, // ⁸
  superscriptDigit9: 8313, // ⁹
  superscriptPlusSign: 8314, // ⁺
  superscriptMinus: 8315, // ⁻
  superscriptEquals: 8316, // ⁼
  superscriptLeftParenthesis: 8317, // ⁽
  superscriptRightParenthesis: 8318, // ⁾
  superscriptLowercaseN: 8319, // ⁿ
  subscriptDigit0: 8320, // ₀
  subscriptDigit1: 8321, // ₁
  subscriptDigit2: 8322, // ₂
  subscriptDigit3: 8323, // ₃
  subscriptDigit4: 8324, // ₄
  subscriptDigit5: 8325, // ₅
  subscriptDigit6: 8326, // ₆
  subscriptDigit7: 8327, // ₇
  subscriptDigit8: 8328, // ₈
  subscriptDigit9: 8329, // ₉
  subscriptPlusSign: 8330, // ₊
  subscriptMinus: 8331, // ₋
  subscriptEquals: 8332, // ₌
  subscriptLeftParenthesis: 8333, // ₍
  subscriptRightParenthesis: 8334, // ₎
  subscriptLowercaseN: 8345, // ₙ
  euroSign: 8364, // €
  bitcoinSign: 8383, // ₿
  partialDifferential: 8706, // ∂
  nabla: 8711, // ∇
  elementOf: 8712, // ∈
  notElementOf: 8713, // ∉
  product: 8719, // ∏
  summation: 8721, // ∑
  minusSign: 8722, // −
  squareRoot: 8730, // √
  infinity: 8734, // ∞
  integral: 8747, // ∫
  approximatelyEqualTo: 8776, // ≈
  notEqualTo: 8800, // ≠
  lessThanOrEqualTo: 8804, // ≤
  greaterThanOrEqualTo: 8805, // ≥
  symbolNull: 9216, // ␀
  symbolStartOfHeading: 9217, // ␁
  symbolStartOfText: 9218, // ␂
  symbolEndOfText: 9219, // ␃
  symbolEndOfTransmission: 9220, // ␄
  symbolEnquiry: 9221, // ␅
  symbolAcknowledge: 9222, // ␆
  symbolBell: 9223, // ␇
  symbolBackspace: 9224, // ␈
  symbolHorizontalTab: 9225, // ␉
  symbolLineFeed: 9226, // ␊
  symbolVerticalTab: 9227, // ␋
  symbolFormFeed: 9228, // ␌
  symbolCarriageReturn: 9229, // ␍
  symbolShiftOut: 9230, // ␎
  symbolShiftIn: 9231, // ␏
  symbolDataLinkEscape: 9232, // ␐
  symbolDeviceControlOne: 9233, // ␑
  symbolDeviceControlTwo: 9234, // ␒
  symbolDeviceControlThree: 9235, // ␓
  symbolDeviceControlFour: 9236, // ␔
  symbolNegativeAcknowledge: 9237, // ␕
  symbolSynchronousIdle: 9238, // ␖
  symbolEndOfTransmissionBlock: 9239, // ␗
  symbolCancel: 9240, // ␘
  symbolEndOfMedium: 9241, // ␙
  symbolSubstitute: 9242, // ␚
  symbolEscape: 9243, // ␛
  symbolFileSeparator: 9244, // ␜
  symbolGroupSeparator: 9245, // ␝
  symbolRecordSeparator: 9246, // ␞
  symbolUnitSeparator: 9247, // ␟
  symbolSpace: 9248, // ␠
  symbolDelete: 9249, // ␡
  symbolNewline: 9252, // ␤
  ideographicSpace: 12_288, // \u3000
  ideographicZero: 12_295, // 〇
  hangulFiller: 12_644, // \u3164
  smallDollarSign: 65_129, // ﹩
  bom: 65_279, // \ufeff
  byteOrderMark: 65_279, // \ufeff
  fullDollarSign: 65_284, // ＄
  fullCentSign: 65_504, // ￠
  fullPoundSign: 65_505, // ￡
  replacementCharacter: 65_533, // �
  monospaceDigit0: 120_822, // 𝟶
  monospaceDigit1: 120_823, // 𝟷
  monospaceDigit2: 120_824, // 𝟸
  monospaceDigit3: 120_825, // 𝟹
  monospaceDigit4: 120_826, // 𝟺
  monospaceDigit5: 120_827, // 𝟻
  monospaceDigit6: 120_828, // 𝟼
  monospaceDigit7: 120_829, // 𝟽
  monospaceDigit8: 120_830, // 𝟾
  monospaceDigit9: 120_831, // 𝟿
  maxCodePoint: 1_114_111 // \udbff\udfff
} as const

export default codes
