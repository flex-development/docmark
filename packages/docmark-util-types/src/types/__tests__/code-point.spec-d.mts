/**
 * @file Type Tests - CodePoint
 * @module docmark-util-types/types/tests/unit-d/CodePoint
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../code-point.mts'

describe('unit-d:types/CodePoint', () => {
  it('should extract number', () => {
    expectTypeOf<TestSubject>().extract<number>().not.toBeNever()
  })
})
