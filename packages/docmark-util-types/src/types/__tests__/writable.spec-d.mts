/**
 * @file Type Tests - Writable
 * @module docmark-util-types/types/tests/unit-d/Writable
 */

import type {
  Chunk,
  Code,
  Grapheme
} from '@flex-development/docmark-util-types'
import type { List } from '@flex-development/mark/core'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../writable.mts'

describe('unit-d:types/Writable', () => {
  it('should extract Code', () => {
    expectTypeOf<TestSubject>().extract<Code>().not.toBeNever()
  })

  it('should extract List<Chunk>', () => {
    expectTypeOf<TestSubject>().extract<List<Chunk>>().not.toBeNever()
  })

  it('should extract string', () => {
    expectTypeOf<TestSubject>().extract<string>().not.toBeNever()
  })

  it('should not extract Grapheme', () => {
    expectTypeOf<TestSubject>().extract<Grapheme>().toBeNever()
  })
})
