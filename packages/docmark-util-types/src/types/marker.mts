/**
 * @file Type Aliases - Marker
 * @module docmark-util-types/types/Marker
 */

import type { Code } from '@flex-development/docmark-util-types'

/**
 * A character code representing a syntactical marker.
 *
 * The eos code, `null`, cannot be a marker.
 *
 * @see {@linkcode Code}
 */
type Marker = NonNullable<Code>

export type { Marker as default }
