/**
 * @file Type Tests - Code
 * @module docmark-util-types/types/tests/unit-d/Code
 */

import type { CodePoint } from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../code.mts'

describe('unit-d:types/Code', () => {
  it('should extract CodePoint', () => {
    expectTypeOf<TestSubject>().extract<CodePoint>().not.toBeNever()
  })

  it('should extract null', () => {
    expectTypeOf<TestSubject>().extract<null>().not.toBeNever()
  })
})
