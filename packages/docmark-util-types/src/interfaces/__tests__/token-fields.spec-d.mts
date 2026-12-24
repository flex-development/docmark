/**
 * @file Type Tests - TokenFields
 * @module docmark-util-types/interfaces/tests/unit-d/TokenFields
 */

import type {
  CommentKind,
  ContentType,
  Language,
  Token,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../token-fields.mts'

describe('unit-d:interfaces/TokenFields', () => {
  it('should match [_balanced?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_balanced')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_close?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_close')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_container?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_container')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_contentTypeTextTrailing?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_contentTypeTextTrailing')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_inactive?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_inactive')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_isInFirstContentOfListItem?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_isInFirstContentOfListItem')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_loose?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_loose')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_open?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_open')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_region?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_region')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [_tokenizer?: TokenizeContext | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_tokenizer')
      .toEqualTypeOf<Nilable<TokenizeContext>>()
  })

  it('should match [_trailing?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_trailing')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [contentType?: ContentType | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('contentType')
      .toEqualTypeOf<Nilable<ContentType>>()
  })

  it('should match [indented?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('indented')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [info?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('info')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [kind?: CommentKind | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('kind')
      .toEqualTypeOf<Nilable<CommentKind>>()
  })

  it('should match [lang?: Language | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('lang')
      .toEqualTypeOf<Nilable<Language>>()
  })

  it('should match [malformed?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('malformed')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [next?: Token | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('next')
      .toEqualTypeOf<Nilable<Token>>()
  })

  it('should match [previous?: Token | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('previous')
      .toEqualTypeOf<Nilable<Token>>()
  })
})
