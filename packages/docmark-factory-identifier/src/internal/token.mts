/**
 * @file Internal - token
 * @module docmark-factory-identifier/internal/token
 */

import { tt } from '@flex-development/docmark-util-symbol'
import type { TokenType } from '@flex-development/docmark-util-types'

/**
 * Normalize a token type.
 *
 * @internal
 *
 * @param {TokenType | null | undefined} type
 *  The token type to normalize
 * @return {TokenType | null}
 *  The specified `type` if not `undefined`, or {@linkcode tt.identifier}
 */
function token(
  this: void,
  type: TokenType | null | undefined
): TokenType | null {
  return type === undefined ? tt.identifier : type
}

export default token
