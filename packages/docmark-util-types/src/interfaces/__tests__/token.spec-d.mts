/**
 * @file Type Tests - Token
 * @module docmark-util-types/interfaces/tests/unit-d/Token
 */

import type {
  Position,
  TokenInfo,
  TokenType
} from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../token.mts'

describe('unit-d:interfaces/Token', () => {
  it('should extend Position', () => {
    expectTypeOf<TestSubject>().toExtend<Position>()
  })

  it('should extend TokenInfo', () => {
    expectTypeOf<TestSubject>().toExtend<TokenInfo>()
  })

  it('should match [type: T]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('type')
      .toEqualTypeOf<TokenType>()
  })
})
