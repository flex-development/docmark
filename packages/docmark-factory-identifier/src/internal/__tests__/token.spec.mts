/**
 * @file Unit Tests - token
 * @module docmark-factory-identifier/utils/tests/unit/token
 */

import { tt } from '@flex-development/docmark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../token.mts'

describe('unit:internal/token', () => {
  it('should return `tt.identifier` if `type` is `undefined`', () => {
    expect(testSubject(undefined)).to.eq(tt.identifier)
  })

  it.each<Parameters<typeof testSubject>>([
    [null],
    [tt.tagNameIdentifier]
  ])('should return `type` if `type` is not `undefined` (%j)', type => {
    expect(testSubject(type)).to.eq(type)
  })
})
