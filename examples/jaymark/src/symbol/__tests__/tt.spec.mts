/**
 * @file Unit Tests - tt
 * @module examples/jaymark/symbol/tests/unit/tt
 */

import { describe, expect, it } from 'vitest'
import testSubject from '../tt.mts'

describe('unit:symbol/tt', () => {
  it('should be token type dictionary', () => {
    expect(testSubject).toMatchSnapshot()
  })
})
