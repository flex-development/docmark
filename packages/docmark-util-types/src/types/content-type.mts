/**
 * @file Type Aliases - ContentType
 * @module docmark-util-types/types/ContentType
 */

import type { ContentTypeMap } from '@flex-development/docmark-util-types'

/**
 * Union of registered content types.
 *
 * Content types identify the kinds of content a parser can tokenize.\
 * They can also be assigned to tokens to identify embedded content that
 * requires further tokenization.
 *
 * To register custom content types, augment {@linkcode ContentTypeMap}.\
 * They will be added to this union automatically.
 */
type ContentType = ContentTypeMap[keyof ContentTypeMap]

export type { ContentType as default }
