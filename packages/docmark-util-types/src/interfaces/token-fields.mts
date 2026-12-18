/**
 * @file Interfaces - TokenFields
 * @module docmark-util-types/interfaces/TokenFields
 */

import type {
  CommentKind,
  ContentType,
  Language,
  Token,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Registry of token fields.
 *
 * This interface can be augmented to register custom token fields.
 *
 * @example
 *  declare module '@flex-development/docmark-util-types' {
 *    interface TokenFields {
 *      value?: string | null | undefined
 *    }
 *  }
 */
interface TokenFields {
  /**
   * Whether a link opening is balanced balanced:
   * it’s not a link opening, but has a balanced closing.
   */
  _balanced?: boolean | undefined

  /**
   * Whether an attention sequence is a closer.
   *
   * Depending on the character before sequences (`**`), the sequence can open,
   * close, both, or none.
   */
  _close?: boolean | undefined

  /**
   * Whether the token represents a `document`-level container.
   */
  _container?: boolean | undefined

  /**
   * When {@linkcode contentType} is `string` or `text`, whether trailing
   * whitespace is sensitive and allowed.\
   * Normally, trailing spaces and tabs are dropped.
   */
  _contentTypeTextTrailing?: boolean | undefined

  /**
   * Whether a link opening cannot be used because links are incorrect.
   */
  _inactive?: boolean | undefined

  /**
   * When parsing GFM task lists, whether a token is in the first content of a
   * list item construct.
   */
  _isInFirstContentOfListItem?: boolean | undefined

  /**
   * When parsing lists, whether a list is loose or not.
   */
  _loose?: boolean | undefined

  /**
   * Whether an attention sequence is an opener.
   *
   * Depending on the character before sequences (`**`), the sequence can open,
   * close, both, or none.
   */
  _open?: boolean | undefined

  /**
   * When {@linkcode contentType} is `comment`, whether the token represents a
   * comment region.
   */
  _region?: boolean | null | undefined

  /**
   * The connected tokenizer used when dealing with linked tokens.
   *
   * @see {@linkcode TokenizeContext}
   */
  _tokenizer?: TokenizeContext | null | undefined

  /**
   * When {@linkcode contentType} is `comment` or `comments` level, whether a
   * `whitespace` token represents trailing whitespace.\
   * Depending on the next logical comment line, trailing whitespaces are
   * resolved into hard breaks or line suffixes.
   */
  _trailing?: boolean | null | undefined

  /**
   * Declare the token as having content of a certain type.
   *
   * @see {@linkcode ContentType}
   */
  contentType?: ContentType | null | undefined

  /**
   * For comments, whether indented syntax was detected.
   *
   * When indented syntax is enabled, the continued lines of a comment can be
   * indented in lieu of explicit line markers.\
   * In an event list, the line's indentation is represented by `commentMarker`
   * tokens spanning a single whitespace each.
   *
   * > 👉 **Note**: A continued line is any line after the first line of an
   * > active comment.
   */
  indented?: boolean | null | undefined

  /**
   * For comments, whether the comment is a documentation comment.
   */
  info?: boolean | null | undefined

  /**
   * For comments, the comment kind.
   *
   * @see {@linkcode CommentKind}
   */
  kind?: CommentKind | null | undefined

  /**
   * For comments, the source language identifier.
   *
   * @see {@linkcode Language}
   */
  lang?: Language | null | undefined

  /**
   * The next token in a list of linked tokens.
   *
   * @see {@linkcode Token}
   */
  next?: Token | null | undefined

  /**
   * The previous token in a list of linked tokens.
   *
   * @see {@linkcode Token}
   */
  previous?: Token | null | undefined
}

export type { TokenFields as default }
