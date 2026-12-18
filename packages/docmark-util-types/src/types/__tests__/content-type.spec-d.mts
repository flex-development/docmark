/**
 * @file Type Tests - ContentType
 * @module docmark-util-types/types/tests/unit-d/ContentType
 */

import type * as micromark from 'micromark-util-types'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../content-type.mts'

describe('unit-d:types/ContentType', () => {
  it('should extract "comment"', () => {
    expectTypeOf<TestSubject>().extract<'comment'>().not.toBeNever()
  })

  it('should extract "comments"', () => {
    expectTypeOf<TestSubject>().extract<'comments'>().not.toBeNever()
  })

  it('should extract "type"', () => {
    expectTypeOf<TestSubject>().extract<'type'>().not.toBeNever()
  })

  it('should extract micromark.ContentType', () => {
    expectTypeOf<TestSubject>().extract<micromark.ContentType>().not.toBeNever()
  })
})
