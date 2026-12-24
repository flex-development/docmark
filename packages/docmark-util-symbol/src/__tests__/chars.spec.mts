/**
 * @file Unit Tests - chars
 * @module docmark-util-symbol/tests/unit/chars
 */

import * as mark from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../chars.mts'

describe('unit:chars', () => {
  it('should be character dictionary', () => {
    expect(testSubject).toMatchSnapshot()
  })

  it('should equal mark.chars', () => {
    expect(testSubject).eql(mark.chars)
  })
})
