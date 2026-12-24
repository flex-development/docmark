/**
 * @file Unit Tests - tt
 * @module docmark-util-symbol/tests/unit/tt
 */

import * as mark from '@flex-development/mark-util-symbol'
import * as micromark from 'micromark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../tt.mts'

describe('unit:tt', () => {
  it('should be token type dictionary', () => {
    expect(testSubject).toMatchSnapshot()
  })

  it('should be superset of mark.tt', () => {
    expect(testSubject).toMatchObject(mark.tt)
  })

  it('should be superset of micromark.types', () => {
    expect(testSubject).toMatchObject(micromark.types)
  })
})
