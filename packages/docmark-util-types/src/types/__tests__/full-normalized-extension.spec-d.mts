/**
 * @file Type Tests - FullNormalizedExtension
 * @module docmark-util-types/types/tests/unit-d/FullNormalizedExtension
 */

import type {
  Extension,
  NormalizedExtension
} from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../full-normalized-extension.mts'

describe('unit-d:types/FullNormalizedExtension', () => {
  it('should extend `Extension`', () => {
    expectTypeOf<TestSubject>().toExtend<Extension>()
  })

  it('should extend `NormalizedExtension`', () => {
    expectTypeOf<TestSubject>().toExtend<NormalizedExtension>()
  })

  it('should equal { [K in keyof Extension]-?: NonNullable<Extension[K]> }', () => {
    // Arrange
    type Expect = { [K in keyof Extension]-?: NonNullable<Extension[K]> }

    // Expect
    expectTypeOf<TestSubject>().toExtend<Expect>()
  })
})
