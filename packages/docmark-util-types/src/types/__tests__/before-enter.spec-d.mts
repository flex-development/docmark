/**
 * @file Type Tests - BeforeEnter
 * @module docmark-util-types/types/tests/unit-d/BeforeEnter
 */

import type {
  TokenFields,
  TokenizeContext,
  TokenType
} from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../before-enter.mts'

describe('unit-d:types/BeforeEnter', () => {
  it('should match [this: TokenizeContext]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<TokenizeContext>()
  })

  describe('parameters', () => {
    it('should be callable with [TokenType, TokenFields]', () => {
      expectTypeOf<TestSubject>()
        .parameters
        .toEqualTypeOf<[TokenType, TokenFields]>()
    })
  })

  describe('returns', () => {
    it('should return undefined', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<undefined>()
    })
  })
})
