/**
 * @file Interfaces - LanguageOptions
 * @module docmark-util-types/interfaces/LanguageOptions
 */

/**
 * Base options for language-specific settings.
 *
 * This interface can be augmented to register custom options,
 * or extended to create language-specific options.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface LanguageOptions {
 *      codeTags?: string[] | null | undefined
 *    }
 *  }
 *
 * @example
 *  import type { LanguageOptions } from '@flex-development/docmark-util-types'
 *
 *  export interface TypeScriptOptions extends LanguageOptions {
 *    documentationOnly?: boolean | null | undefined
 *  }
 *
 *  declare module '@flex-development/docmark-util-types' {
 *    interface Settings {
 *      typescript?: TypeScriptOptions | null | undefined
 *    }
 *  }
 */
interface LanguageOptions {
  /**
   * Whether indented comment continuation syntax is enabled.
   */
  indented?: boolean | null | undefined
}

export type { LanguageOptions as default }
