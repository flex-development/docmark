/**
 * @file Type Aliases - LanguageSettings
 * @module docmark-util-types/types/LanguageSettings
 */

import type {
  Language,
  LanguageOptions
} from '@flex-development/docmark-util-types'

/**
 * Record where each key is a {@linkcode Language}
 * and each value is an optional {@linkcode LanguageOptions} object.
 *
 * To register custom language identifiers, augment {@linkcode LanguageMap}.\
 * They will be added to this record automatically.
 */
type LanguageSettings = {
  [Lang in Language]?: LanguageOptions | null | undefined
}

export type { LanguageSettings as default }
