/**
 * @file Interfaces - TokenInfo
 * @module docmark-util-types/interfaces/TokenInfo
 */

import type {
  Position,
  TokenFields
} from '@flex-development/docmark-util-types'

/**
 * Information related to a token.
 *
 * @see {@linkcode Position}
 * @see {@linkcode TokenFields}
 *
 * @extends {Position}
 * @extends {TokenFields}
 */
interface TokenInfo extends Position, TokenFields {}

export type { TokenInfo as default }
