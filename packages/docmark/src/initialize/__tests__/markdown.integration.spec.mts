/**
 * @file Integration Tests - markdown
 * @module docmark/initialize/tests/integration/markdown
 */

import fixLineSuffixes from '#tests/utils/fix-line-suffixes'
import fixSkipPositions from '#tests/utils/fix-skip-positions'
import { parse, postprocess, preprocess } from '@flex-development/docmark'
import { constants, tt } from '@flex-development/docmark-util-symbol'
import type { Chunk, FileLike } from '@flex-development/docmark-util-types'
import pathe from '@flex-development/pathe'
import { ksort } from '@flex-development/tutils'
import { commonmark } from 'commonmark.json'
import { ok } from 'devlop'
import * as micromark from 'micromark'
import type * as mut from 'micromark-util-types'
import { readSync as read } from 'to-vfile'
import { beforeAll, describe, expect, it } from 'vitest'

describe('integration:initialize/markdown', () => {
  type Markdown = (
    this: void,
    file: FileLike,
    options?: mut.ParseOptions | undefined
  ) => mut.Event[]

  let directory: string
  let markdown: Markdown

  beforeAll(() => {
    directory = 'packages/docmark/__fixtures__/content/markdown'

    /**
     * Parse markdown.
     *
     * @this {void}
     *
     * @param {FileLike} file
     *  The file to parse
     * @param {mut.ParseOptions | undefined} [options]
     *  Options for parsing
     * @return {mut.Event[]}
     *  The list of events
     */
    markdown = function markdown(
      this: void,
      file: FileLike,
      options?: mut.ParseOptions | undefined
    ): mut.Event[] {
      return fixSkipPositions(
        micromark.postprocess(
          fixLineSuffixes(micromark.parse(options))
            .document()
            .write(micromark.preprocess()(file.value, undefined, true))
        )
      )
    }
  })

  it.each<[path: string, ...Parameters<typeof parse>]>([
    ['attention.md'],
    ['autolink.md'],
    ['blockquote.md'],
    ['character-escape.md'],
    ['character-reference.md'],
    ['character-references-everywhere.md'],
    ['code-fenced.md'],
    ['code-indented.md'],
    [
      'code-indented.md',
      { extensions: [{ disable: { null: [tt.codeIndented] } }] }
    ],
    ['code-text.md'],
    ['definition.md'],
    ['hard-break-escape.md'],
    ['hard-break-prefix.md'],
    ['heading-atx.md'],
    ['heading-setext.md'],
    ['html-flow.md'],
    ['html-text.md'],
    ['empty.md'],
    ['image-reference.md'],
    ['image-resource-eol.md'],
    ['image-resource.md'],
    ['link-reference-with-phrasing.md'],
    ['link-reference.md'],
    ['link-resource-eol.md'],
    ['link-resource.md'],
    ['list.md'],
    ['nul.md'],
    ['paragraph.md'],
    ['replacement-character.md'],
    ['thematic-break.md']
  ])('should parse markdown (%j,%j)', (path, options) => {
    // Arrange
    const file: FileLike = read(pathe.join(directory, path))
    const nul: boolean = false
    const tabSize: number = constants.tabSize
    const slice: Chunk[] = preprocess({ nul, tabSize })(file, undefined, true)

    // Setup
    const baseline = markdown(file, options as mut.ParseOptions)
    let index: number = -1

    // Act
    const result = postprocess(parse(options).document().write(slice))

    // Expect
    expect(result).to.have.property('length', baseline.length)

    // Expect (conditional)
    if (result.length) {
      expect(result).to.each.have.nested.property('1.start')
      expect(result).to.each.have.nested.property('1.end')
    }

    // Expect (event v. event)
    while (++index < result.length) {
      ok(result[index], 'expected `result[index]`')
      ok(baseline[index], 'expected `baseline[index]`')

      const [bEvent, bToken, bSelf] = baseline[index]!
      const [event, token, self] = result[index]!

      expect(event).to.eq(bEvent)
      expect(token.type).to.eq(bToken.type)
      expect(token.start).to.eql({ ...bToken.start, _graphIndex: -1 })
      expect(token.end).to.eql({ ...bToken.end, _graphIndex: -1 })

      if (!bToken._container && path !== 'nul.md') {
        expect(self.sliceSerialize(token)).to.eq(bSelf.sliceSerialize(bToken))
      }
    }
  })

  describe('commonmark', () => {
    const sections: Record<string, string[]> = {}
    let index: number = -1

    while (++index < commonmark.length) {
      const { markdown, section } = commonmark[index]!
      const key: string = section.toLowerCase()
      const list: string[] = sections[key] ?? (sections[key] = [])
      list.push(markdown)
    }

    describe.each(Object.keys(ksort(sections)))('%s', section => {
      it.each(sections[section]!)('should parse markdown (%j)', value => {
        const tabSize: number = constants.tabSize
        const slice: Chunk[] = preprocess({ tabSize })(value, undefined, true)

        // Setup
        const baseline = markdown({ value })
        let index: number = -1

        // Act
        const result = postprocess(parse().document().write(slice))

        // Expect
        expect(result).to.have.property('length', baseline.length)

        // Expect (conditional)
        if (result.length) {
          expect(result).to.each.have.nested.property('1.start')
          expect(result).to.each.have.nested.property('1.end')
        }

        // Expect (event v. event)
        while (++index < result.length) {
          ok(result[index], 'expected `result[index]`')
          ok(baseline[index], 'expected `baseline[index]`')

          const [bEvent, bToken, bSelf] = baseline[index]!
          const [event, token, self] = result[index]!

          expect(event).to.eq(bEvent)
          expect(token.type).to.eq(bToken.type)
          expect(token.start).to.eql({ ...bToken.start, _graphIndex: -1 })
          expect(token.end).to.eql({ ...bToken.end, _graphIndex: -1 })

          if (!bToken._container) {
            const value: string = self.sliceSerialize(token)

            expect(value).to.eq(bSelf.sliceSerialize(bToken))
          }
        }
      })
    })
  })
})
