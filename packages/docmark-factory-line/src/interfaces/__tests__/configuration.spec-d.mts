/**
 * @file Type Tests - Configuration
 * @module docmark-factory-line/interfaces/tests/unit-d/Configuration
 */

import type { Markers } from '@flex-development/docmark-util-types'
import type { RequiredKeys } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../configuration.mts'

describe('unit-d:interfaces/Configuration', () => {
  it('should have all required keys', () => {
    expectTypeOf<keyof TestSubject>().toEqualTypeOf<RequiredKeys<TestSubject>>()
  })

  it('should match [allowIndentedContinuation: boolean]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('allowIndentedContinuation')
      .toEqualTypeOf<boolean>()
  })

  it('should match [continuationMarkers: Markers]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('continuationMarkers')
      .toEqualTypeOf<Markers | undefined>()
  })

  it('should match [markers: Markers]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('markers')
      .toEqualTypeOf<Markers>()
  })
})
