/**
 * @file Type Aliases - CodeCheck
 * @module docmark-util-types/types/CodeCheck
 */

/**
 * Check whether a value passes a character code test.
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The value to check
 * @return {boolean}
 *  Whether `code` passes the test
 */
type CodeCheck = (this: void, code: unknown) => boolean

export type { CodeCheck as default }
