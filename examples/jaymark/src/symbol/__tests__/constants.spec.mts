/**
 * @file Unit Tests - constants
 * @module examples/jaymark/symbol/tests/unit/constants
 */

import { describe, expect, it } from 'vitest'
import testSubject from '../constants.mts'

describe('unit:symbol/constants', () => {
  it('should be constants dictionary', () => {
    expect(testSubject).toMatchSnapshot()
  })
})
