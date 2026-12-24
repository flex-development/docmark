/**
 * @file Type Tests - TokenizeContext
 * @module docmark-util-types/interfaces/tests/unit-d/TokenizeContext
 */

import type {
  Code,
  CodeCheck,
  Construct,
  ContainerState,
  ContentType,
  CreateToken,
  DefineSkip,
  Event,
  Hooks,
  Now,
  ParseContext,
  SerializeChunks,
  SliceSerialize,
  SliceStream,
  Write
} from '@flex-development/docmark-util-types'
import type { Nilable, ReadonlyKeys } from '@flex-development/tutils'
import type { Debugger } from 'debug'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../tokenize-context.mts'

describe('unit-d:interfaces/TokenizeContext', () => {
  it('should match [_contentTypeTextTrailing?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_contentTypeTextTrailing')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [_gfmTasklistFirstContentOfListItem?: boolean | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('_gfmTasklistFirstContentOfListItem')
      .toEqualTypeOf<boolean | undefined>()
  })

  it('should match [break: CodeCheck]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('break')
      .toEqualTypeOf<CodeCheck>()
  })

  it('should match [check?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('check')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [code: Code]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('code').toEqualTypeOf<Code>()
  })

  it('should match [concrete?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('concrete')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [containerState?: ContainerState | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('containerState')
      .toEqualTypeOf<Nilable<ContainerState>>()
  })

  it('should match [readonly contentType: ContentType]', () => {
    expectTypeOf<ReadonlyKeys<TestSubject>>()
      .extract<'contentType'>()
      .not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('contentType')
      .toEqualTypeOf<ContentType>()
  })

  it('should match [currentConstruct?: Construct | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('currentConstruct')
      .toEqualTypeOf<Nilable<Construct>>()
  })

  it('should match [readonly debug: Debugger]', () => {
    expectTypeOf<ReadonlyKeys<TestSubject>>()
      .extract<'debug'>()
      .not.toBeNever()
    expectTypeOf<TestSubject>()
      .toHaveProperty('debug')
      .toEqualTypeOf<Debugger>()
  })

  it('should match [defineSkip: DefineSkip]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('defineSkip')
      .toEqualTypeOf<DefineSkip>()
  })

  it('should match [eol: CodeCheck]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('eol').toEqualTypeOf<CodeCheck>()
  })

  it('should match [events: Event[]]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('events')
      .toEqualTypeOf<Event[]>()
  })

  it('should match [hooks: Hooks]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('hooks').toEqualTypeOf<Hooks>()
  })

  it('should match [interrupt?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('interrupt')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [moveOnBreak?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('moveOnBreak')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [noEmptyTokens?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('noEmptyTokens')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [noPrevious?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('noPrevious')
      .toEqualTypeOf<Nilable<boolean>>()
  })

  it('should match [now: Now]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('now').toEqualTypeOf<Now>()
  })

  it('should match [parser: ParseContext]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('parser')
      .toEqualTypeOf<ParseContext>()
  })

  it('should match [previous: Code]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('previous').toEqualTypeOf<Code>()
  })

  it('should match [serializeChunks: SerializeChunks]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('serializeChunks')
      .toEqualTypeOf<SerializeChunks>()
  })

  it('should match [sliceSerialize: SliceSerialize]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('sliceSerialize')
      .toEqualTypeOf<SliceSerialize>()
  })

  it('should match [sliceStream: SliceStream]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('sliceStream')
      .toEqualTypeOf<SliceStream>()
  })

  it('should match [token: CreateToken]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('token')
      .toEqualTypeOf<CreateToken>()
  })

  it('should match [write: Write]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('write').toEqualTypeOf<Write>()
  })
})
