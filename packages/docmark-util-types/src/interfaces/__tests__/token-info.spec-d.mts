/**
 * @file Type Tests - TokenInfo
 * @module docmark-util-types/interfaces/tests/unit-d/TokenInfo
 */

import type {
  Position,
  TokenFields
} from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../token-info.mts'

describe('unit-d:interfaces/TokenInfo', () => {
  it('should extend Position', () => {
    expectTypeOf<TestSubject>().toExtend<Position>()
  })

  it('should extend TokenFields', () => {
    expectTypeOf<TestSubject>().toExtend<TokenFields>()
  })
})
