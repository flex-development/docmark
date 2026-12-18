/**
 * @file Extensions - syntax
 * @module docmark/extensions/syntax
 */

import { summary, typeExpressionValue } from '@flex-development/docmark-grammar'
import { constants } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'

/**
 * The `docmark` syntax extension.
 *
 * @see {@linkcode NormalizedExtension}
 *
 * @internal
 *
 * @const {NormalizedExtension} syntax
 */
const syntax: NormalizedExtension = {
  [constants.contentTypeComments]: {},
  [constants.contentTypeComment]: { null: summary },
  [constants.contentTypeType]: { null: typeExpressionValue },
  [constants.extensionFieldDisable]: { null: [] },
  [constants.extensionFieldSettings]: {}
}

export default syntax
