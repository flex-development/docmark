/**
 * @file Type Tests - ParseOptions
 * @module docmark-util-types/interfaces/tests/unit-d/ParseOptions
 */

import type {
  CodeCheck,
  CodePoint,
  Extension,
  FinalizeContext,
  InitialConstructs
} from '@flex-development/docmark-util-types'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../parse-options.mts'

describe('unit-d:interfaces/ParseOptions', () => {
  it('should match [break?: CodeCheck | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('break')
      .toEqualTypeOf<Nilable<CodeCheck>>()
  })

  it('should match [breakcode?: CodePoint | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('breakcode')
      .toEqualTypeOf<Nilable<CodePoint>>()
  })

  it('should match [debug?: string | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('debug')
      .toEqualTypeOf<Nilable<string>>()
  })

  it('should match [debug?: string | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('debug')
      .toEqualTypeOf<Nilable<string>>()
  })

  it('should match [eol?: CodeCheck | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('eol')
      .toEqualTypeOf<Nilable<CodeCheck>>()
  })

  it('should match [extensions?: Extension[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('extensions')
      .toEqualTypeOf<Nilable<Extension[]>>()
  })

  it('should match [finalizeContext?: FinalizeContext | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('finalizeContext')
      .toEqualTypeOf<Nilable<FinalizeContext>>()
  })

  it('should match [initializers?: Partial<InitialConstructs> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('initializers')
      .toEqualTypeOf<Nilable<Partial<InitialConstructs>>>()
  })
})
