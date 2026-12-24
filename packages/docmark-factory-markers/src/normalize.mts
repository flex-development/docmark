/**
 * @file normalize
 * @module docmark-factory-markers/normalize
 */

import type {
  CodeCheck,
  Marker,
  MarkerInfo
} from '@flex-development/docmark-util-types'
import * as mark from '@flex-development/mark-factory-markers'

/**
 * Normalize a marker configuration.
 *
 * Marker info objects are returned as-is.\
 * Marker codes and predicates are converted to info objects.
 *
 * The default marker token type is not applied during normalization.
 *
 * @template {MarkerInfo} T
 *  The marker info
 *
 * @this {void}
 *
 * @param {CodeCheck | Marker | T} marker
 *  The marker matcher, code, or info object
 * @return {T}
 *  The marker info object
 */
function normalize<T extends MarkerInfo>(
  this: void,
  marker: CodeCheck | Marker | T
): T {
  return mark.normalize(marker)
}

export default normalize
