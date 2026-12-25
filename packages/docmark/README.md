# docmark

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark.svg)](https://npmjs.com/package/@flex-development/docmark)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark.svg)](https://www.npmcharts.com/compare/@flex-development/docmark?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark?cache)](https://bundlephobia.com/package/@flex-development/docmark)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark)](https://packagephobia.now.sh/result?p=@flex-development/docmark)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark)](https://bundlephobia.com/package/@flex-development/docmark)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

a comment parser with support for markdown

> **Note**: This is the `docmark` package from the docmark monorepo.\
> See the [monorepo readme][docmark] for more on the project.\
> See this readme for how to use it.

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
  - [Parsing comments](#parsing-comments)
  - [Parsing comment content](#parsing-comment-content)
- [API](#api)
  - [`docmark(value[, encoding][, options])`][api-docmark]
  - [`parse([options])`][api-parse]
  - [`postprocess(events)`][api-postprocess]
  - [`preprocess([options])`][api-preprocess]
- [Types](#types)
  - [`Options`][types-options]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

<!-- note: this section has to be in sync with the monorepo readme. -->

`docmark` is an open source comment parser with support for markdown written in TypeScript.\
The parser is implemented as a state machine that emits concrete tokens with positional info.\
External tools and libraries can turn these tokens into different things.

Comment recognition, comment regions, and embedded content parsing can be extended or customized.\
Source language integration is optional.

## When should I use this?

Use this package when you need to parse comments into concrete tokens with precise positional information.

This package provides the infrastructure for building parsers with support for language-specific comments,
documentation syntaxes, and embedded content.

It does not prescribe a particular source language, documentation standard, syntax tree, or output format.

If you need to recognize comments in a particular source language or parse specialized documentation syntax,
use or create syntax extensions.

## Install

This package is [ESM only][esm].

In Node.js (version 22+) with [yarn][]:

```sh
yarn add @flex-development/docmark
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { docmark } from 'https://esm.sh/@flex-development/docmark'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { docmark } from 'https://esm.sh/@flex-development/docmark'
</script>
```

## Use

### Parsing comments

`docmark` does not recognize any particular source language's comment markers by default.

To recognize comments for a source language, create and register a construct at the `comments` level.\
If a `language` initializer isn't defined, `chunkLanguage` tokens stay in the event stream.

```ts
import { docmark } from '@flex-development/docmark'
import { factoryBlockComment } from '@flex-development/docmark-factory-block'
import {
  chars,
  codes,
  constants,
  ev,
  kind,
  tt
} from '@flex-development/docmark-util-symbol'
import type {
  ContinuableConstruct,
  Event,
  MarkersPack,
  TokenFields,
  TokenizeContext,
  Value
} from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * The block comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @const {ContinuableConstruct} blockComment
 */
const blockComment: ContinuableConstruct = factoryBlockComment({
  construct: {
    /**
     * Determine if any `comment` tokens represent docblocks.
     *
     * @this {void}
     *
     * @param {Event[]} events
     *  The current list of events
     * @return {Event[]}
     *  The list of changed events
     */
    resolve(this: void, events: Event[]): Event[] {
      /**
       * The index of the current event.
       *
       * @var {number} index
       */
      let index: number = -1

      while (++index < events.length) {
        ok(events[index], 'expected `events[index]`')
        const [event, token, self] = events[index]!

        // determine if a block comment represents a documentation comment.
        // the comment opener is available via `containerState`.
        if (
          event === ev.enter &&
          token.type === tt.comment &&
          token.kind === kind.block
        ) {
          ok(self.containerState, 'expected `containerState` inside comment')
          ok(self.containerState.opener, 'expected comment opener token')

          const { opener } = self.containerState

          // a docblock comment opener contains three characters.
          // any other block comment opener contains two characters.
          token.info = opener.end.offset - opener.start.offset === 3
          if (!token.info) delete token.info
        }
      }

      return events
    }
  },

  /**
   * Create a token fields object.
   *
   * @this {TokenizeContext}
   *
   * @return {TokenFields}
   *  The token fields object
   */
  fields(this: TokenizeContext): TokenFields {
    return { info: undefined }
  },

  /**
   * Create a markers configuration.
   *
   * @this {TokenizeContext}
   *
   * @return {MarkersPack}
   *  The markers configuration
   */
  markers(this: TokenizeContext): MarkersPack {
    return {
      closer: [codes.asterisk, codes.slash],
      line: codes.asterisk,
      opener: [
        { code: codes.slash },
        { code: codes.asterisk },
        { code: codes.asterisk, optional: true }
      ]
    }
  }
})

/**
 * The value to parse.
 *
 * @const {Value} value
 */
const value: Value = [
  '/**',
  ' * This is a documentation comment.',
  ' *',
  ' * The parent construct runs at the `comments` content level.',
  ' */'
].join(chars.lf)

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(value, {
  extensions: [
    {
      [constants.contentTypeComments]: {
        [codes.slash]: blockComment
      }
    }
  ]
})

/**
 * The index of the current event.
 *
 * @var {number} index
 */
let index: number = -1

while (++index < events.length) {
  ok(events[index], 'expected `events[index]`')
  const [event, token] = events[index]!

  Object.defineProperties(token, {
    _tokenizer: { enumerable: false, writable: true },
    next: { enumerable: false, writable: true },
    previous: { enumerable: false, writable: true }
  })

  console.dir([event, token], {
    breakLength: 100,
    depth: 5,
    numericSeparator: true
  })
}
```

To see the output, run [`examples/comments.mts`](./examples/comments.mts).

### Parsing comment content

The default parser runs at the `comments` content level,
where comment recognition is handled by registered syntax extensions.

To parse comment content that has already been extracted and normalized,
run the parser at the `comment` content level instead.

```ts
import { docmark } from '@flex-development/docmark'
import { constants } from '@flex-development/docmark-util-symbol'
import type { Event, Value } from '@flex-development/docmark-util-types'
import { ok } from 'devlop'

/**
 * The value to parse.
 *
 * @const {Value} value
 */
const value: Value = 'Tokenize **comment content**.'

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(value, {
  contentType: constants.contentTypeComment
})

/**
 * The index of the current event.
 *
 * @var {number} index
 */
let index: number = -1

while (++index < events.length) {
  ok(events[index], 'expected `events[index]`')
  const [event, token] = events[index]!

  console.dir([event, token], {
    breakLength: 100,
    depth: 5,
    numericSeparator: true
  })
}
```

To see the output, run [`examples/comment.mts`](./examples/comment.mts).

## API

This package exports the identifiers [`docmark`][api-docmark], [`parse`][api-parse], [`postprocess`][api-postprocess],
and [`preprocess`][api-preprocess].\
The default export is `docmark`.

### `docmark(value[, encoding][, options])`

Create an event stream.

The algorithm has three phases:

1. Preprocess the input `value`
2. Run the appropriate content-level parser
3. Postprocess the resulting events

By default, the `comments` parser is used.

#### Overloads

```ts
function docmark(
  this: void,
  value: FileLike | Value | null | undefined,
  encoding?: Encoding | null | undefined,
  options?: Options | null | undefined
): Event[]
```

```ts
function docmark(
  this: void,
  value: FileLike | Value | null | undefined,
  options?: Options | null | undefined
): Event[]
```

#### Parameters

- `value` ([`FileLike`][file-like] | [`Value`][value] | `null` | `undefined`)
  — the source file or content to parse
- `encoding` ([`Encoding`][encoding] | `null` | `undefined`, optional)
  — the character encoding to use when `value` or its contents is an `Uint8Array`
- `options` ([`Options`][types-options] | `null` | `undefined`, optional)
  — the configuration options

#### Returns

([`Event[]`][event]) The list of events

### `parse([options])`

Create a parser.

Tokenizers deal with one content type.\
The parser is the object dealing with it all.

#### Parameters

- `options` ([`ParseOptions`][parse-options] | `null` | `undefined`, optional)
  — the parse options

#### Returns

([`ParseContext`][parse-context]) The parse context

### `postprocess(events)`

Postprocess events.

This function repeatedly calls [`subtokenize`][subtokenize]
until no further embedded content can be tokenized, then resolves containers.

End-of-content ([`tt.eoc`][tt]) events preceding the actual end of the event stream are removed.

#### Parameters

- `events` ([`Event[]`][event])
  — the current list of events

#### Returns

([`Event[]`][event]) The list of changed events

### `preprocess([options])`

Create a preprocessor to turn a value into chunks.

The preprocessor:

- Decodes byte input into text
- Optionally omits a leading byte order mark from the decoded string
- Normalizes line ending sequences into their corresponding stream sentinels
  when recognized by `options.eol` or [`eol`][eol]
- Normalizes horizontal tabs into tab and virtual space codes
- Preserves NUL characters by default, or substitutes with the replacement character when `options.nul` is `false`
- Uses [`Intl.Segmenter`][intl-segmenter] to represent multi-code-point graphemes as grapheme chunks;
  ordinary text remains in string chunks
- Omits decoded empty strings by default; `options.allowEmptyChunk` preserves them as [`codes.empty`][codes]

Existing character code and grapheme chunks are preserved.

Each invocation of the preprocessor processes input independently.\
Decoder, tab-column, and grapheme segmentation state is **not** retained across calls.
Preprocess a complete text value when these operations need to span arbitrary input boundaries.

#### Parameters

- `options` ([`PreprocessOptions`][preprocess-options] | `null` | `undefined`, optional)
  — the preprocessing options

#### Returns

([`Preprocessor`][preprocessor]) The preprocessor

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `Options`

Options for creating an event stream (`interface`).

#### Extends

- [`ParseOptions`][parse-options]
- [`PreprocessOptions`][preprocess-options]

#### Properties

- `contentType` ([`ContentType`][content-type] | `null` | `undefined`, optional)
  — the content type of the parser to run
  - **default**: [`constants.contentTypeComments`][constants]

## Project

### Version

docmark adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-docmark]: #docmarkvalue-encoding-options

[api-parse]: #parseoptions

[api-postprocess]: #postprocessevents

[api-preprocess]: #preprocessoptions

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[codes]: ../docmark-util-symbol/src/codes.mts

[constants]: ../docmark-util-symbol/src/constants.mts

[content-type]: ../docmark-util-types/src/types/content-type.mts

[contributing]: ../../CONTRIBUTING.md

[docmark]: ../../README.md

[encoding]: ../docmark-util-types/src/types/encoding.mts

[eol]: https://github.com/flex-development/mark/blob/main/packages/mark-util-character/README.md#eolcode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[event]: ../docmark-util-types/src/types/event.mts

[file-like]: ../docmark-util-types/src/interfaces/file-like.mts

[intl-segmenter]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter

[parse-context]: ../docmark-util-types/src/interfaces/parse-context.mts

[parse-options]: ../docmark-util-types/src/interfaces/parse-options.mts

[preprocess-options]: ../docmark-util-types/src/interfaces/preprocess-options.mts

[preprocessor]: ../docmark-util-types/src/types/preprocessor.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[subtokenize]: ../docmark-util-subtokenize/README.md#subtokenizeevents

[tt]: ../docmark-util-symbol/src/tt.mts

[types-options]: #options

[typescript]: https://www.typescriptlang.org

[value]: ../docmark-util-types/src/types/value.mts

[yarn]: https://yarnpkg.com
