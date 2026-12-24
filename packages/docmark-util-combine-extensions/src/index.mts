/**
 * @file combineExtensions
 * @module docmark-util-combine-extensions
 */

import type {
  CreateExtensions,
  Extensions,
  NormalizedExtension
} from '@flex-development/docmark-util-types'
import combine from '@flex-development/mark-util-combine-extensions'

export { combineExtensions, combineExtensions as default }

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension type
 *
 * @param {CreateExtensions | Extensions | null | undefined} extensions
 *  The extension, collection of extensions, or extension factory
 * @return {T}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned.\
 *  The type parameter does not validate that the result
 *  contains any specific fields
 */
function combineExtensions<T extends NormalizedExtension>(
  extensions: CreateExtensions | Extensions | null | undefined
): T

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension type
 *
 * @param {(CreateExtensions | Extensions | null | undefined)[]} extensions
 *  The extensions to combine
 * @return {T}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned.\
 *  The type parameter does not validate that the result
 *  contains any specific fields
 */
function combineExtensions<T extends NormalizedExtension>(
  ...extensions: (CreateExtensions | Extensions | null | undefined)[]
): T

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @param {CreateExtensions | Extensions | null | undefined} extensions
 *  The extension or collection of extensions
 * @param {(CreateExtensions | Extensions | null | undefined)[]} sources
 *  The extensions to combine
 * @return {NormalizedExtension}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned
 */
function combineExtensions(
  extensions: CreateExtensions | Extensions | null | undefined,
  ...sources: (CreateExtensions | Extensions | null | undefined)[]
): NormalizedExtension {
  return combine(extensions, ...sources)
}
