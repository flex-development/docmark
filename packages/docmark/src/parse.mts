/**
 * @file parse
 * @module docmark/parse
 */

import {
  combineExtensions
} from '@flex-development/docmark-util-combine-extensions'
import { codes, constants } from '@flex-development/docmark-util-symbol'
import type {
  ContentType,
  InitialConstructs,
  NormalizedExtension,
  ParseContext,
  ParseOptions,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { createTokenizer, type Options } from '@flex-development/mark-parser'
import markdown from './extensions/markdown.mts'
import syntax from './extensions/syntax.mts'
import comment from './initialize/comment.mts'
import comments from './initialize/comments.mts'
import content from './initialize/content.mts'
import document from './initialize/document.mts'
import flow from './initialize/flow.mts'
import { string, text } from './initialize/text.mts'
import typeExpression from './initialize/type.mts'

export default parse

/**
 * Create a parser.
 *
 * Tokenizers deal with one content type.\
 * The parser is the object dealing with it all.
 *
 * @see {@linkcode ParseContext}
 * @see {@linkcode ParseOptions}
 *
 * @this {void}
 *
 * @param {ParseOptions | null | undefined} [options]
 *  The parse options
 * @return {ParseContext}
 *  The parse context
 */
function parse(
  this: void,
  options?: ParseOptions | null | undefined
): ParseContext {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} context
   */
  const context: TokenizeContext = createTokenizer({
    break: options?.break,
    breakcode: options?.breakcode,
    debug: options?.debug ?? 'docmark',
    eol: options?.eol,
    extensions: extensions as Options['extensions'],
    finalizeContext,
    initialize: initialize as Options['initialize']
  })

  return context.parser

  /**
   * Create a syntax extension.
   *
   * @this {void}
   *
   * @return {NormalizedExtension}
   *  The normalized syntax extension
   */
  function extensions(this: void): NormalizedExtension {
    return combineExtensions(syntax, markdown, options?.extensions)
  }

  /**
   * Finalize the tokenization context.
   *
   * @this {void}
   *
   * @param {TokenizeContext} self
   *  The base tokenization context
   * @return {undefined}
   */
  function finalizeContext(this: void, self: TokenizeContext): undefined {
    if (typeof self.parser.defined === 'undefined') self.parser.defined = []
    if (typeof self.parser.lazy === 'undefined') self.parser.lazy = {}

    switch (self.contentType) {
      case constants.contentTypeDocument:
      case constants.contentTypeFlow:
      case constants.contentTypeContent:
      case constants.contentTypeText:
      case constants.contentTypeString:
        self.code = codes.eos
        self.previous = codes.eos
        self.noEmptyTokens = true
        self.noPrevious = true
        break
      case constants.contentTypeSource:
      case constants.contentTypeComments:
      case constants.contentTypeComment:
      case constants.contentTypeType:
        self.code = codes.bos
        self.previous = codes.bos
        break
      case constants.contentTypeLanguage:
        self.code = codes.bos
        self.previous = codes.bos
        self.moveOnBreak = true
        self.noEmptyTokens = true
        break
      default:
        break
    }

    if (self.contentType as ContentType | undefined) {
      options?.finalizeContext?.(self)
    }

    return void self
  }

  /**
   * Create a record of initial constructs.
   *
   * @this {void}
   *
   * @return {InitialConstructs}
   *  The record of initial constructs
   */
  function initialize(this: void): InitialConstructs {
    /**
     * The record of initial constructs.
     *
     * @const {InitialConstructs} constructs
     */
    const constructs: InitialConstructs = {
      [constants.contentTypeSource]: comments,
      [constants.contentTypeComments]: comments,
      [constants.contentTypeComment]: comment,
      [constants.contentTypeType]: typeExpression,
      [constants.contentTypeDocument]: document,
      [constants.contentTypeFlow]: flow,
      [constants.contentTypeContent]: content,
      [constants.contentTypeText]: text,
      [constants.contentTypeString]: string
    }

    // merge custom initializers into the record of initial constructs.
    Object.assign(constructs, { ...options?.initializers })

    // ensure the `source` initializer matches the `comments` initializer.
    // although these parsers are the same, the `comments` parser is intended
    // for users who do need not source language support.
    // it is exposed purely for the sake of readability.
    // the `source` parser is for users who *do* need source language support
    // and would find accessing the `comments` parser awkward.
    constructs.source = Object.assign({}, constructs.comments)

    return constructs
  }
}
