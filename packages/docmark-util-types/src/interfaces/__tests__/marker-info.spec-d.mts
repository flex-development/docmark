/**
 * @file Type Tests - MarkerInfo
 * @module docmark-util-types/interfaces/tests/unit-d/MarkerInfo
 */

import type {
  CodeCheck,
  Marker,
  TokenFields,
  TokenType
} from '@flex-development/docmark-util-types'
import type {
  Nilable,
  OptionalKeys,
  RequiredKeys
} from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../marker-info.mts'

describe('unit-d:interfaces/MarkerInfo', () => {
  type Optional = OptionalKeys<TestSubject>
  type Required = RequiredKeys<TestSubject>

  it('should match [code: CodeCheck | Marker | true]', () => {
    expectTypeOf<Required>().extract<'code'>().not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('code')
      .toEqualTypeOf<CodeCheck | Marker | true>()
  })

  it('should match [fields?: TokenFields | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'fields'>().not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('fields')
      .toEqualTypeOf<Nilable<TokenFields>>()
  })

  it('should match [optional?: boolean | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'optional'>().not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('optional')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [type?: TokenType | null | undefined]', () => {
    expectTypeOf<Optional>().extract<'type'>().not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('type')
      .toEqualTypeOf<Nilable<TokenType>>()
  })
})
