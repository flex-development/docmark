/**
 * @file Type Tests - Extensions
 * @module docmark-util-types/types/tests/unit-d/Extensions
 */

import type { Extension } from '@flex-development/docmark-util-types'
import type { List } from '@flex-development/mark/core'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extensions.mts'

describe('unit-d:types/Extensions', () => {
  it('should extract Extension', () => {
    expectTypeOf<TestSubject>().extract<Extension>().not.toBeNever()
  })

  it('should extract List<Extension>', () => {
    expectTypeOf<TestSubject>().extract<List<Extension>>().not.toBeNever()
  })
})
