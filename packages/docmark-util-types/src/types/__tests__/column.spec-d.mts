/**
 * @file Type Tests - Column
 * @module docmark-util-types/types/tests/unit-d/Column
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../column.mts'

describe('unit-d:types/Column', () => {
  it('should equal number', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<number>()
  })
})
