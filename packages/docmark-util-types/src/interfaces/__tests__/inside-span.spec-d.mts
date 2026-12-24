/**
 * @file Type Tests - InsideSpan
 * @module docmark-util-types/interfaces/tests/unit-d/InsideSpan
 */

import type { Construct } from '@flex-development/docmark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../inside-span.mts'

describe('unit-d:interfaces/InsideSpan', () => {
  it('should match [null?: Pick<Construct, "resolveAll">[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('null')
      .toEqualTypeOf<Pick<Construct, 'resolveAll'>[] | null | undefined>()
  })
})
