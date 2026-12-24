/**
 * @file Type Tests - FileLike
 * @module docmark-util-types/interfaces/tests/unit-d/FileLike
 */

import type { Value } from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../file-like.mts'

describe('unit-d:interfaces/FileLike', () => {
  it('should match [value: Value]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('value').toEqualTypeOf<Value>()
  })
})
