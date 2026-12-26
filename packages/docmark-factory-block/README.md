# docmark-factory-block

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-block%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-block.svg)](https://npmjs.com/package/@flex-development/docmark-factory-block)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-block.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-block?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-block?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-block)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-block)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-block)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-block)](https://bundlephobia.com/package/@flex-development/docmark-factory-block)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] factory to parse block comments

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factoryBlockComment<T>(options)`][api-factory]
- [Types](#types)
  - [`Options`][api-options]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a construct factory for tokenizing block comments.

The comment opener, closer, and line markers can be configured to support different source languages
and comment conventions.

Comment content is emitted as chunks for further parsing.

## When should I use this?

Use this factory when implementing [`docmark`][docmark] syntax extensions for source languages with block comments.

The factory handles comment boundaries, line prefixes, padding, and optional indented continuation,
allowing extensions to focus on configuring comment recognition rather than implementing the
underlying tokenization logic.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-factory-block
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factoryBlockComment } from 'https://esm.sh/@flex-development/docmark-factory-block'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factoryBlockComment } from 'https://esm.sh/@flex-development/docmark-factory-block'
</script>
```

## Use

Create a block comment construct:

```ts
import { factoryBlockComment } from '@flex-development/docmark-factory-block'
import { codes, ev, kind, tt } from '@flex-development/docmark-util-symbol'
import type {
  ContinuableConstruct,
  Event,
  MarkersPack,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { ok as assert } from 'devlop'

/**
 * The block comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @see {@linkcode ContinuableConstruct}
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
        assert(events[index], 'expected `events[index]`')
        const [event, token, self] = events[index]!

        // determine if a block comment is a docblock.
        if (
          event === ev.enter &&
          token.type === tt.comment &&
          token.kind === kind.block
        ) {
          assert(self.containerState, 'expected persistent comment state')
          assert(self.containerState.opener, 'expected comment opener token')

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

  fields: { info: undefined },

  /**
   * Create a comment markers configuration.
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
        codes.slash,
        codes.asterisk,
        { code: codes.asterisk, optional: true }
      ]
    }
  },

  /**
   * Check whether a block comment is allowed at the current position.
   *
   * @this {TokenizeContext}
   *
   * @return {boolean}
   *  Whether a block comment is not allowed
   */
  skipComment(this: TokenizeContext): boolean {
    assert(this.parser.constructs.settings, 'expected parser settings')
    return !!this.parser.skipComment
  }
})

export default blockComment
```

Register the construct in a syntax extension:

```ts
import { codes, constants } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'
import blockComment from './block.comment.mts'

/**
 * The syntax extension.
 *
 * @const {NormalizedExtension} extension
 */
const extension: NormalizedExtension = {
  [constants.contentTypeComments]: {
    [codes.slash]: [blockComment]
  }
}

export default extension
```

## API

This package exports the identifier [`factoryBlockComment`][api-factory].\
The default export is `factoryBlockComment`.

### `factoryBlockComment<T>(options)`

Create a construct that tokenizes block comments.

The returned construct handles comment openers, continued lines, comment line prefixes, and comment closers.

Comment content is emitted as `chunkComment` tokens for further parsing at the `comment` content level.\
Chunk linking and content tokenization are handled by the parent initializer.

End of stream can terminate an open comment without a recognized closer.

The construct is intended to be registered at the `comments` content level.

#### Type Parameters

- `T` ([`ContinuableConstruct`][continuable-construct])
  — the block comment construct

#### Parameters

- `options` ([`Options`][api-options])
  — the options for creating the construct

#### Returns

(`T`) The block comment construct

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `Options`

Options for creating a block comment construct (`interface`).

#### Properties

- `allowIndentedContinuation` ([`AllowIndentedLines`][allow-indented-lines] | `boolean` | `undefined`, optional)
  — whether continued lines can be indented in lieu of an explicit line marker,
  or a function that returns a boolean indicating as such.\
  a continued line is any line after the first line of an active comment.\
  when indented syntax is enabled, the line marker for a continued line is any character code satisfying
  the [`whitespace`][whitespace] predicate.\
  indented continuation is only enabled when a line marker is configured.
  leading comment padding is aligned with the middle of the current comment opener.\
  functions are called with the current tokenization context after the comment opener has been recognized,
  before parsing continued lines
  - **default**: `false`
- `construct` ([`Partial<Construct>`][construct] | `null` | `undefined`, optional)
  — additional construct info.
  > 👉 **note**: the construct's `continuation` and `tokenize` properties will be overridden.\
  > the `exit` hook is called before the factory's `exit` hook exits the block comment.\
  > use `finalizeConstruct` to override construct properties after the factory has initialized them
- `fields` ([`CreateFields`][create-fields] | [`TokenFields`][token-fields] | `null` | `undefined`, optional)
  — additional `comment` token fields, or a function that returns the token fields object.\
  fields are applied when the token is `enter`ed, before the comment opener is attempted
- `finalizeConstruct` ([`FinalizeConstruct<ContinuableConstruct>`][finalize-construct] | `null` | `undefined`, optional)
  — finalize the block comment construct.\
  functions are called after the factory has initialized the construct's properties
  and before the construct is returned.\
  the construct may be modified in place
- `markers` ([`CreateMarkersPack`][create-markers-pack] | [`MarkersPack`][markers-pack])
  — the markers configuration, or a function that returns the configuration.\
  factory functions are called with the current tokenization context when the comment opener is attempted.\
  block comment openers must contain at least two (`2`) character codes
- `skipComment` ([`SkipComment`][skip-comment] | `null` | `undefined`, optional)
  — check whether block comment recognition should be skipped at the current position.\
  returning `true` causes the construct to fail before entering a `comment` token or consuming any character codes

## Project

### Version

docmark-factory-block adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[allow-indented-lines]: ../docmark-util-types/src/types/allow-indented-lines.mts

[api-factory]: #factoryblockcommenttoptions

[api-options]: #options

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[construct]: ../docmark-util-types/src/interfaces/construct.mts

[continuable-construct]: ../docmark-util-types/src/interfaces/continuable-construct.mts

[contributing]: ../../CONTRIBUTING.md

[create-fields]: ../docmark-util-types/src/types/create-fields.mts

[create-markers-pack]: ../docmark-util-types/src/types/create-markers-pack.mts

[docmark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[finalize-construct]: ../docmark-util-types/src/types/finalize-construct.mts

[markers-pack]: ../docmark-util-types/src/interfaces/markers-pack.mts

[semver]: https://semver.org

[skip-comment]: ../docmark-util-types/src/types/skip-comment.mts

[sponsor]: https://github.com/sponsors/flex-development

[token-fields]: ../docmark-util-types/src/interfaces/token-fields.mts

[typescript]: https://www.typescriptlang.org

[whitespace]: https://github.com/flex-development/mark/blob/main/packages/mark-util-character/README.md#whitespacecode

[yarn]: https://yarnpkg.com
