/**
 * @file factoryMarkers
 * @module docmark-factory-markers/factory
 */

import { normalize } from '@flex-development/docmark-factory-markers/utils'
import { tt } from '@flex-development/docmark-util-symbol'
import type {
  CodeCheck,
  Effects,
  MarkerInfo,
  Markers,
  MarkerSequence,
  State
} from '@flex-development/docmark-util-types'
import factory from '@flex-development/mark-factory-markers'

/**
 * Create a state that tokenizes a sequence of markers.
 *
 * The returned state consumes each marker in `markers` in order.\
 * Each marker produces a token using the specified token type,
 * or {@linkcode tt.commentMarker} by default.
 *
 * If the input does not match the expected sequence,
 * tokenization fails without consuming the mismatching character.
 *
 * @see {@linkcode CodeCheck}
 * @see {@linkcode Effects}
 * @see {@linkcode Markers}
 * @see {@linkcode State}
 *
 * @this {void}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {State} nok
 *  The failed tokenization state
 * @param {CodeCheck | Markers} markers
 *  The marker matcher, info object, code, or sequence
 * @return {State}
 *  The initial state
 */
function factoryMarkers(
  this: void,
  effects: Effects,
  ok: State,
  nok: State,
  markers: CodeCheck | Markers
): State {
  // normalize the initial sequence.
  if (!Array.isArray(markers)) markers = [markers]

  /**
   * The marker info list.
   *
   * @const {MarkerInfo[]} info
   */
  const info: MarkerInfo[] = [...markers].map(normalize).map(info => ({
    ...info,
    type: info.type === undefined ? tt.commentMarker : info.type
  }))

  return factory(effects, ok, nok, info as MarkerSequence)
}

export default factoryMarkers
