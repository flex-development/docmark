/**
 * @file Type Tests - Extension
 * @module docmark-util-types/interfaces/tests/unit-d/Extension
 */

import type {
  AttentionMarkers,
  ConstructRecord,
  Disable,
  InsideSpan,
  Settings
} from '@flex-development/docmark-util-types'
import type * as mark from '@flex-development/mark/parse'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extension.mts'

describe('unit-d:interfaces/Extension', () => {
  it('should extend mark.Extension', () => {
    expectTypeOf<TestSubject>().toExtend<mark.Extension>()
  })

  it('should match [attentionMarkers?: AttentionMarkers | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('attentionMarkers')
      .toEqualTypeOf<Nilable<AttentionMarkers>>()
  })

  it('should match [comment?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('comment')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [comments?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('comments')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [content?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('content')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [contentInitial?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('contentInitial')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [disable?: Disable | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('disable')
      .toEqualTypeOf<Nilable<Disable>>()
  })

  it('should match [document?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('document')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [flow?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('flow')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [flowInitial?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('flowInitial')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [insideSpan?: InsideSpan | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('insideSpan')
      .toEqualTypeOf<Nilable<InsideSpan>>()
  })

  it('should match [settings?: Settings | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('settings')
      .toEqualTypeOf<Nilable<Settings>>()
  })

  it('should match [string?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('string')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [text?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('text')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })

  it('should match [type?: ConstructRecord | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('type')
      .toEqualTypeOf<Nilable<ConstructRecord>>()
  })
})
