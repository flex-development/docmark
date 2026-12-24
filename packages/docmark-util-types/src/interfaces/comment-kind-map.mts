/**
 * @file Interfaces - CommentKindMap
 * @module docmark-util-types/interfaces/CommentKindMap
 */

/**
 * Registry of comment kinds.
 *
 * Libraries and other tools can augment this interface to register custom
 * comment kinds.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface CommentKindMap {
 *      directive: 'directive'
 *    }
 *  }
 */
interface CommentKindMap {
  block: 'block'
  hashbang: 'hashbang'
  line: 'line'
}

export type { CommentKindMap as default }
