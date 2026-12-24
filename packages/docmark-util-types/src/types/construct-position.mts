/**
 * @file Type Aliases - ConstructPosition
 * @module docmark-util-types/types/ConstructPosition
 */

import type { ConstructRecord } from '@flex-development/docmark-util-types'

/**
 * The position of a construct when merging into a {@linkcode ConstructRecord}.
 *
 * Positions determine where a construct is inserted relative to existing
 * constructs for the same character code when merging construct records.
 */
type ConstructPosition = 'after' | 'before'

export type { ConstructPosition as default }
