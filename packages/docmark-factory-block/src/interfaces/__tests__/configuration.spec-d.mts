/**
 * @file Type Tests - Configuration
 * @module docmark-factory-block/interfaces/tests/unit-d/Configuration
 */

import type {
  MarkerInfo,
  MarkersPack
} from '@flex-development/docmark-util-types'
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

  it('should match [fm: Record<keyof Omit<MarkersPack, "line">, MarkerInfo>]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('fm')
      .toEqualTypeOf<Record<keyof Omit<MarkersPack, 'line'>, MarkerInfo>>()
  })

  it('should match [markers: MarkersPack]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('markers')
      .toEqualTypeOf<MarkersPack>()
  })
})
