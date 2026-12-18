/**
 * @file Type Tests - Grapheme
 * @module docmark-util-types/types/tests/unit-d/Grapheme
 */

import type { CodePoint } from '@flex-development/mark/parse'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../grapheme.mts'

describe('unit-d:types/Grapheme', () => {
  it('should equal readonly [CodePoint, CodePoint, ...CodePoint[]]', () => {
    // Arrange
    type Expect = readonly [CodePoint, CodePoint, ...CodePoint[]]

    // Expect
    expectTypeOf<TestSubject>().toEqualTypeOf<Expect>()
  })

  it('should match [length: number]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('length').toEqualTypeOf<number>()
  })
})
