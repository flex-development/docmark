/**
 * @file Interfaces - Token
 * @module docmark-util-types/interfaces/Token
 */

import type {
  Code,
  TokenInfo,
  TokenType
} from '@flex-development/docmark-util-types'

/**
 * A typed span of zero (`0`) or more character codes.
 *
 * Tokens are the core of what `docmark` produces:
 * libraries and other tools can turn them into different things.
 *
 * Tokens are essentially names attached to a slice of character codes,
 * such as `eoc` for end of content, `lineEndingBlank` for certain line endings,
 * `codeFenced` for fenced code, or `summary` for an entire comment summary.
 *
 * Sometimes, more info is attached to tokens, such as `_open` and `_close`
 * by `attention` (strong, emphasis) to signal whether the sequence can open
 * or close an attention run.
 *
 * Certain fields (`contentType`, `next`, and `previous`) are used in many
 * cases: linked tokens for subcontent.
 * Linked tokens are used because outer constructs are parsed first.\
 * For example:
 *
 * ```ts
 * // > *a
 * //   b*.
 * ```
 *
 * Given a construct that recognizes line comment syntax,
 * at the `comments` content level:
 *
 * 1. The comment's opening markers and the space after them are parsed first
 * 2. The rest of the line is a `chunkComment` token
 * 3. The comment's continuation markers and the space after them are parsed
 * 4. The rest of the continuation line is another `chunkComment` token
 *
 * The two `chunkComment` tokens are linked together
 * and the chunks they span are passed through the `comment` tokenizer.\
 * Then:
 *
 * 1. A `summary` is entered
 * 2. A zero-width `summaryMarker` is entered and exited
 * 3. The first line of normalized comment content is a `chunkMarkdown` token
 * 4. The second line of normalized comment content
 *    is another `chunkMarkdown` token
 * 5. The `summary` is exited
 *
 * The two `chunkMarkdown` tokens are linked together
 * and the chunks they span are passed through the `document` tokenizer.\
 * Then:
 *
 * 1. The block quote marker and the space after it are parsed first
 * 2. The rest of the line is a `chunkFlow` token
 * 3. The two spaces on the second line are a `linePrefix`
 * 4. The rest of the continuation line is another `chunkFlow` token
 *
 * The two `chunkFlow` tokens are linked together and the chunks they span are
 * passed through the `flow` tokenizer.\
 * Then:
 *
 * 1. The content is represented by `chunkContent` tokens
 *    and passed through the `content` tokenizer
 * 2. A paragraph is recognized
 *    and its contents are represented by `chunkText` tokens
 * 3. The chunks spanned by the `chunkText` tokens are passed
 *    through the `text` tokenizer
 * 4. The attention (emphasis) and data (“raw” characters) are finally parsed
 *
 * Sometimes tokens need more info.\
 * This interface can be augmented to register custom token fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface Token {
 *      value?: string | null | undefined
 *    }
 *  }
 *
 * @see {@linkcode Code}
 * @see {@linkcode TokenInfo}
 * @see {@linkcode TokenType}
 *
 * @template {TokenType} [T=TokenType]
 *  The token type
 *
 * @extends {TokenInfo}
 */
interface Token<T extends TokenType = TokenType> extends TokenInfo {
  /**
   * The token type.
   */
  type: T
}

export type { Token as default }
