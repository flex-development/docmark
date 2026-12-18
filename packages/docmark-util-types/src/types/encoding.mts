/**
 * @file Type Aliases - Encoding
 * @module docmark-util-types/types/Encoding
 */

import type { EncodingMap } from '@flex-development/docmark-util-types'

/**
 * Union of encodings supported by {@linkcode TextDecoder}.
 *
 * > 👉 **Note**: Arbitrary encodings can be supported depending on how an
 * > engine is built, so any string *could* be valid.
 *
 * To register custom encodings, augment {@linkcode EncodingMap}.\
 * They will be added to this union automatically.
 */
type Encoding = EncodingMap[keyof EncodingMap]

export type { Encoding as default }
