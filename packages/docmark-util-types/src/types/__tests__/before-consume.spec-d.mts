/**
 * @file Type Tests - BeforeConsume
 * @module docmark-util-types/types/tests/unit-d/BeforeConsume
 */

import type {
  Code,
  Place,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../before-consume.mts'

describe('unit-d:types/BeforeConsume', () => {
  it('should match [this: TokenizeContext]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<TokenizeContext>()
  })

  describe('parameters', () => {
    it('should be callable with [Code, Place]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Code, Place]>()
    })
  })

  describe('returns', () => {
    it('should return undefined', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<undefined>()
    })
  })
})
