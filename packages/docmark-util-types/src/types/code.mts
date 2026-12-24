/**
 * @file Type Aliases - Code
 * @module docmark-util-types/types/Code
 */

import type { CodePoint } from '@flex-development/docmark-util-types'

/**
 * A character code, with `null` denoting end of stream (eos).
 *
 * Nonnegative character codes typically represent Unicode code points,
 * such as those returned by [`String#codePointAt`][codepointat].
 * Negative integers can represent special stream codes, such as line endings
 * and tabs.
 *
 * [codepointat]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt
 *
 * @see {@linkcode CodePoint}
 */
type Code = CodePoint | null

export type { Code as default }
