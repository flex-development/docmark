/**
 * @file Type Tests - CommentKindMap
 * @module docmark-util-types/interfaces/tests/unit-d/CommentKindMap
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../comment-kind-map.mts'

describe('unit-d:interfaces/CommentKindMap', () => {
  it('should match [block: "block"]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('block')
      .toEqualTypeOf<'block'>()
  })

  it('should match [hashbang: "hashbang"]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('hashbang')
      .toEqualTypeOf<'hashbang'>()
  })

  it('should match [line: "line"]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('line').toEqualTypeOf<'line'>()
  })
})
