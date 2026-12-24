/**
 * @file Unit Tests - constants
 * @module docmark-util-symbol/tests/unit/constants
 */

import * as mark from '@flex-development/mark-util-symbol'
import * as micromark from 'micromark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../constants.mts'

describe('unit:constants', () => {
  it('should be constants dictionary', () => {
    expect(testSubject).toMatchSnapshot()
  })

  it('should be superset of micromark.constants', () => {
    expect(testSubject).toMatchObject(micromark.constants)
  })

  it('should not be superset of mark.constants', () => {
    expect(testSubject).not.toMatchObject(mark.constants)
  })
})
