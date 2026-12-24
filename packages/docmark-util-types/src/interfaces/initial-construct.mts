/**
 * @file Interfaces - InitialConstruct
 * @module docmark-util-types/interfaces/InitialConstruct
 */

import type {
  Construct,
  Initializer
} from '@flex-development/docmark-util-types'

/**
 * A construct that initializes tokenization for a content type.
 *
 * > 👉 **Note**: Like a construct,
 * > but `tokenize` does not accept `ok` or `nok`.
 *
 * @see {@linkcode Construct}
 *
 * @extends {Construct}
 */
interface InitialConstruct extends Construct {
  /**
   * Set up a state machine to handle character codes streaming in.
   *
   * @see {@linkcode Initializer}
   *
   * @override
   */
  tokenize: Initializer
}

export type { InitialConstruct as default }
