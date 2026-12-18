/**
 * @file combineExtensions
 * @module docmark-util-combine-extensions
 */

import type {
  Extension,
  NormalizedExtension
} from '@flex-development/docmark-util-types'
import combine from '@flex-development/mark-util-combine-extensions'

export { combineExtensions, combineExtensions as default }

/**
 * Combine multiple extensions into one.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension
 *
 * @param {Extension | Extension[] | null | undefined} extensions
 *  The extension to copy or the list of extensions to combine
 * @return {T}
 *  The combined extension
 */
function combineExtensions<T extends NormalizedExtension>(
  extensions: Extension | Extension[] | null | undefined
): T

/**
 * Combine multiple extensions into one.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension
 *
 * @param {(Extension | Extension[] | null | undefined)[]} extensions
 *  The extensions to combine
 * @return {T}
 *  The combined extension
 */
function combineExtensions<T extends NormalizedExtension>(
  ...extensions: (Extension | Extension[] | null | undefined)[]
): T

/**
 * Combine multiple extensions into one.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension
 *
 * @param {Extension | Extension[] | null | undefined} extensions
 *  The extension or list of extensions
 * @param {(Extension | Extension[] | null | undefined)[]} sources
 *  The extensions to combine
 * @return {T}
 *  The combined extension
 */
function combineExtensions<T extends NormalizedExtension>(
  extensions: Extension | Extension[] | null | undefined,
  ...sources: (Extension | Extension[] | null | undefined)[]
): T {
  return combine(extensions, ...sources)
}
