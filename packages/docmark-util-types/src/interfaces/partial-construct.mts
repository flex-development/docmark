/**
 * @file Interfaces - PartialConstruct
 * @module docmark-util-types/interfaces/PartialConstruct
 */

import type { Construct } from '@flex-development/docmark-util-types'

/**
 * A construct that does not replace
 * the current construct in a tokenization context.
 *
 * @see {@linkcode Construct}
 *
 * @extends {Construct}
 */
interface PartialConstruct extends Construct {
  /**
   * Whether the construct represents a partial construct.
   *
   * @override
   */
  partial: true
}

export type { PartialConstruct as default }
