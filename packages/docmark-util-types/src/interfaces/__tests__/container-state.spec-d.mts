/**
 * @file Type Tests - ContainerState
 * @module docmark-util-types/interfaces/tests/unit-d/ContainerState
 */

import type { Token } from '@flex-development/docmark-util-types'
import type { Nilable } from '@flex-development/tutils'
import type * as micromark from 'micromark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../container-state.mts'

describe('unit-d:interfaces/ContainerState', () => {
  it('should extend micromark.ContainerState', () => {
    expectTypeOf<TestSubject>().toExtend<micromark.ContainerState>()
  })

  it('should match [comment?: Token | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('comment')
      .toEqualTypeOf<Nilable<Token>>()
  })

  it('should match [opener?: Token | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('opener')
      .toEqualTypeOf<Nilable<Token>>()
  })

  it('should match [openerWidth?: number | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('openerWidth')
      .toEqualTypeOf<Nilable<number>>()
  })
})
