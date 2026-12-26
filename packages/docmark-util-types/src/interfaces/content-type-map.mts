/**
 * @file Interfaces - ContentTypeMap
 * @module docmark-util-types/interfaces/ContentTypeMap
 */

import type { Initializer } from '@flex-development/docmark-util-types'

/**
 * Registry of content types.
 *
 * This interface can be augmented to register custom content types.
 *
 * The highest content level is `language`,
 * an optional level representing source language content surrounding comments.\
 * Constructs run at this level can influence comment recognition and determine
 * whether recognition should be skipped at the current position.
 *
 * The next content level, or highest level without source language parsing,
 * is `comments`.\
 * This level determines the boundaries between comments and other source
 * language content.\
 * When available, the default `comments` {@linkcode Initializer} runs a live,
 * internal `language` parser to assist with comment recognition.
 *
 * The `comment` content level covers the normalized content within comments,
 * including comment regions and markdown content.\
 * By default, only the `summary` construct is registered as a comment region.\
 * Syntax extensions can disable the default comment summary construct,
 * as well as register new region constructs.
 *
 * Although not registered by default, a `tag` is also considered a region.\
 * Certain tags (e.g. `@return`) may contain type metadata (e.g. `{State}`).\
 * The content inside type metadata is considered `type` expression content.\
 * No specialized type expression constructs are registered by default.
 * Instead, the default initializer tokenizes type expression content into a
 * single `typeExpressionValue` token.
 *
 * The default `micromark` content types are also supported.
 *
 * *`document`* is the highest level of markdown content.\
 * It includes containers (lists, block quotes) and flow.
 *
 * Containers in markdown come from the margin
 * and include more constructs on the lines that define them.
 *
 * For example, a block quote with a paragraph inside it:
 *
 * ```markdown
 * > hello world
 * ```
 *
 * *`flow`* represents the sections, such as headings, code, and content,
 * which are parsed per line. An example is HTML, which has a certain starting
 * condition (such as `<script>` on its own line),
 * then continues until an end condition is found (such as `</script>`).
 * If that end condition is never found, the flow continues until the end of the
 * containing content.
 *
 * *`content`* is zero or more definitions, followed by zero or one paragraph.
 * This content level is needed to make certain edge cases around definitions
 * spec compliant.
 * Definitions are unlike other things in markdown, in that they behave like
 * *`text`* because they can contain arbitrary line endings, but *have* to end
 * at a line ending or end of content.
 * Otherwise, the definition is instead seen as a paragraph.
 *
 * The content in markdown first needs to be parsed up to this level to figure
 * out which things are defined, for the whole document, before continuing on
 * with *`text`*, as whether a link or image reference forms or not depends on
 * whether it's defined.
 *
 * *`text`* contains phrasing content
 * such as attention (emphasis, strong), media (links, images), and actual text.
 *
 * *`string`* is a limited *`text`*-like content type
 * that only allows character references and escape sequences.
 * It exists in things such as identifiers (media references, definitions),
 * titles, and URLs.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface ContentTypeMap {
 *      source: 'source'
 *    }
 *  }
 */
interface ContentTypeMap {
  comment: 'comment'
  comments: 'comments'
  content: 'content'
  document: 'document'
  flow: 'flow'
  language: 'language'
  string: 'string'
  text: 'text'
  type: 'type'
}

export type { ContentTypeMap as default }
