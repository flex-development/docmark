/**
 * @file Type Tests - ConstructRecord
 * @module docmark-util-types/interfaces/tests/unit-d/ConstructRecord
 */

import type { ConstructPack } from '@flex-development/docmark-util-types'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../construct-record.mts'

describe('unit-d:interfaces/ConstructRecord', () => {
  it('should match [[x: CodePoint]: ConstructPack | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty(32)
      .toEqualTypeOf<Nilable<ConstructPack>>()
  })

  it('should match [null?: ConstructPack | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('null')
      .toEqualTypeOf<Nilable<ConstructPack>>()
  })
})
