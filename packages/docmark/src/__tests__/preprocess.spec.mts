/**
 * @file Unit Tests - preprocess
 * @module docmark/tests/unit/preprocess
 */

import { constants } from '@flex-development/docmark-util-symbol'
import { preprocess } from '@flex-development/mark-parser'
import { describe, expect, it, vi } from 'vitest'
import testSubject from '../preprocess.mts'

vi.mock('@flex-development/mark-parser', async og => {
  const module: { preprocess: typeof preprocess } = await og()
  return { preprocess: vi.fn(module.preprocess).mockName('preprocess') }
})

describe('unit:preprocess', () => {
  it.each<Parameters<typeof testSubject>>([
    [],
    [{ tabSize: constants.tabSize }]
  ])('should return preprocessor', options => {
    expect(testSubject(options)).to.be.a('function')
    expect(preprocess).toHaveBeenCalledExactlyOnceWith(options)
  })
})
