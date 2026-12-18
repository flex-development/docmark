/**
 * @file Type Aliases - Code
 * @module docmark-util-types/types/Code
 */

import type { CodePoint } from '@flex-development/docmark-util-types'

/**
 * A character code.
 *
 * This is often the same as what [`String#codePointAt`][codepointat] yields,
 * but `docmark` adds meaning to other values as well.
 *
 * The code `null` represents the end of the input stream (`eos`).
 * Negative integers are used instead of certain sequences of characters (such
 * as line endings and tabs).
 *
 * [codepointat]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt
 *
 * @see {@linkcode CodePoint}
 */
type Code = CodePoint | null

export type { Code as default }
