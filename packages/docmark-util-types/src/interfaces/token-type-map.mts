/**
 * @file Interfaces - TokenTypeMap
 * @module docmark-util-types/interfaces/TokenTypeMap
 */

import type * as micromark from 'micromark-util-types'

/**
 * Registry of token types.
 *
 * This interface can be augmented to register custom token types.\
 * Libraries extending `docmark` must register their token types.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface TokenTypeMap {
 *      objectExpression: 'objectExpression'
 *    }
 *  }
 *
 * @see {@linkcode micromark.TokenTypeMap}
 *
 * @extends {micromark.TokenTypeMap}
 */
interface TokenTypeMap extends micromark.TokenTypeMap {
  chunkComment: 'chunkComment'
  chunkExpression: 'chunkExpression'
  chunkLanguage: 'chunkLanguage'
  chunkMarkdown: 'chunkMarkdown'
  chunkType: 'chunkType'
  comment: 'comment'
  commentCloser: 'commentCloser'
  commentLinePrefix: 'commentLinePrefix'
  commentMarker: 'commentMarker'
  commentOpener: 'commentOpener'
  commentPadding: 'commentPadding'
  eoc: 'eoc'
  identifier: 'identifier'
  inlineTag: 'inlineTag'
  inlineTagMarker: 'inlineTagMarker'
  inlineTagText: 'inlineTagText'
  interpreterArgument: 'interpreterArgument'
  interpreterPath: 'interpreterPath'
  listItem: 'listItem'
  namepath: 'namepath'
  namepathConnector: 'namepathConnector'
  namepathIdentifier: 'namepathIdentifier'
  namepathMarker: 'namepathMarker'
  summary: 'summary'
  summaryMarker: 'summaryMarker'
  tag: 'tag'
  tagName: 'tagName'
  tagNameIdentifier: 'tagNameIdentifier'
  tagNameMarker: 'tagNameMarker'
  typeExpression: 'typeExpression'
  typeExpressionValue: 'typeExpressionValue'
  typeMetadata: 'typeMetadata'
  typeMetadataMarker: 'typeMetadataMarker'
}

export type { TokenTypeMap as default }
