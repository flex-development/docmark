/**
 * @file Interfaces - LanguageMap
 * @module docmark-util-types/interfaces/LanguageMap
 */

/**
 * Registry of source language identifiers.
 *
 * This interface can be augmented to register custom languages.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface LanguageMap {
 *      rust: 'rust'
 *    }
 *  }
 */
interface LanguageMap {
  css: 'css'
  html: 'html'
  javascript: 'javascript'
  json: 'json'
  markdown: 'markdown'
  mdx: 'mdx'

  /**
   * Forbidden language id.
   *
   * The string `null` is not a supported source language identifier.
   */
  null: never

  sass: 'sass'
  shell: 'shell'
  typescript: 'typescript'
  xml: 'xml'
  yaml: 'yaml'
}

export type { LanguageMap as default }
