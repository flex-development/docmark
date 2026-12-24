/**
 * @file Unit Tests - ev
 * @module docmark-util-symbol/tests/unit/ev
 */

import * as mark from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ev.mts'

describe('unit:ev', () => {
  it('should be event type dictionary', () => {
    expect(testSubject).to.have.keys(['enter', 'exit'])
    expect(testSubject).to.have.property('enter', 'enter')
    expect(testSubject).to.have.property('exit', 'exit')
  })

  it('should equal mark.ev', () => {
    expect(testSubject).eql(mark.ev)
  })
})
