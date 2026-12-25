# docmark-factory-line

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-line%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-line.svg)](https://npmjs.com/package/@flex-development/docmark-factory-line)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-line.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-line?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-line?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-line)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-line)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-line)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-line)](https://bundlephobia.com/package/@flex-development/docmark-factory-line)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] factory to parse line comments

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factoryLineComment<T>(options)`][api-factory]
- [Types](#types)
  - [`Options`][api-options]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a construct factory for tokenizing line comments.

The marker sequence used to recognize comment openers and continued lines
can be configured to support different source languages and comment conventions.

Comment content is emitted as chunks for further parsing.

## When should I use this?

Use this factory when implementing [`docmark`][docmark] syntax extensions for source languages with line comments.

The factory handles comment boundaries, line prefixes, padding, and optional indented continuation,
allowing extensions to focus on configuring comment recognition rather than implementing the
underlying tokenization logic.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-factory-line
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factoryLineComment } from 'https://esm.sh/@flex-development/docmark-factory-line'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factoryLineComment } from 'https://esm.sh/@flex-development/docmark-factory-line'
</script>
```

## Use

Create a line comment construct:

```ts
import { factoryLineComment } from '@flex-development/docmark-factory-line'
import { codes } from '@flex-development/docmark-util-symbol'
import type {
  ContinuableConstruct,
  TokenizeContext
} from '@flex-development/docmark-util-types'
import { ok as assert } from 'devlop'

/**
 * The line comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @see {@linkcode ContinuableConstruct}
 *
 * @const {ContinuableConstruct} lineComment
 */
const lineComment: ContinuableConstruct = factoryLineComment({
  markers: [
    { code: codes.slash, fields: { _open: true } },
    { code: codes.slash, fields: { _close: true } }
  ],

  /**
   * Check whether a line comment is allowed at the current position.
   *
   * @this {TokenizeContext}
   *
   * @return {boolean}
   *  Whether a line comment is not allowed
   */
  skipComment(this: TokenizeContext): boolean {
    assert(this.parser.constructs.settings, 'expected parser settings')
    return !!this.parser.skipComment
  }
})

export default lineComment
```

Register the construct in a syntax extension:

```ts
import { codes, constants } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'
import lineComment from './line.comment.mts'

/**
 * The syntax extension.
 *
 * @const {NormalizedExtension} extension
 */
const extension: NormalizedExtension = {
  [constants.contentTypeComments]: {
    [codes.slash]: [lineComment]
  }
}

export default extension
```

## API

This package exports the identifier [`factoryLineComment`][api-factory].\
The default export is `factoryLineComment`.

### `factoryLineComment<T>(options)`

Create a construct that tokenizes line comments.

The returned construct handles comment openers, continued lines, and comment line prefixes.

Comment content is emitted as `chunkComment` tokens for further parsing at the `comment` content level.\
Chunk linking and content tokenization are handled by the parent initializer.

The construct is intended to be registered at the `comments` content level.

#### Type Parameters

- `T` ([`ContinuableConstruct`][continuable-construct])
  — the line comment construct

#### Parameters

- `options` ([`Options`][api-options])
  — the options for creating the construct

#### Returns

(`T`) The line comment construct

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `Options`

Options for creating a line comment construct (`interface`).

#### Properties

- `allowIndentedContinuation` ([`AllowIndentedLines`][allow-indented-lines] | `boolean` | `undefined`, optional)
  — whether continued lines can be indented in lieu of explicit line markers,
  or a function that returns a boolean indicating as such.\
  a continued line is any line after the first line of an active comment.\
  when indented syntax is enabled, line markers for a continued line are any character codes satisfying
  the [`whitespace`][whitespace] predicate.\
  leading comment padding is aligned with the start of the active comment opener.
  after alignment, the implicit marker sequence must span at least one whitespace character
  and may span up to the width of the opener.\
  functions are called with the current tokenization context after the comment opener has been recognized,
  before parsing continued lines
  - **default**: `false`
- `construct` ([`Partial<Construct>`][construct] | `null` | `undefined`, optional)
  — additional construct info.
  > 👉 **note**: the construct's `continuation` and `tokenize` properties will be overridden.\
  > the `exit` hook is called before the factory's `exit` hook exits the line comment.\
  > use `finalizeConstruct` to override construct properties after the factory has initialized them
- `fields` ([`CreateFields`][create-fields] | [`TokenFields`][token-fields] | `null` | `undefined`, optional)
  — additional `comment` token fields, or a function that returns the token fields object.\
  fields are applied when the token is `enter`ed, before the comment opener is attempted
- `finalizeConstruct` ([`FinalizeConstruct<ContinuableConstruct>`][finalize-construct] | `null` | `undefined`, optional)
  — finalize the line comment construct.\
  functions are called after the factory has initialized the construct's properties
  and before the construct is returned.\
  the construct may be modified in place
- `markers` ([`CreateMarkers`][create-markers] | [`Markers`][markers])
  — the markers configuration, or a function that returns the configuration.\
  the configuration is used to recognize the comment opener and explicitly marked continued lines.\
  factory functions are called with the current tokenization context when the comment opener is attempted
- `skipComment` ([`SkipComment`][skip-comment] | `null` | `undefined`, optional)
  — check whether line comment recognition should be skipped at the current position.\
  returning `true` causes the construct to fail before entering a `comment` token or consuming any character codes.\
  this function is called when attempting to open a new comment, **not when attempting to continue an active comment**

## Project

### Version

docmark-factory-line adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[allow-indented-lines]: ../docmark-util-types/src/types/allow-indented-lines.mts

[api-factory]: #factorylinecommenttoptions

[api-options]: #options

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[construct]: ../docmark-util-types/src/interfaces/construct.mts

[continuable-construct]: ../docmark-util-types/src/interfaces/continuable-construct.mts

[contributing]: ../../CONTRIBUTING.md

[create-fields]: ../docmark-util-types/src/types/create-fields.mts

[create-markers]: ../docmark-util-types/src/types/create-markers.mts

[docmark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[finalize-construct]: ../docmark-util-types/src/types/finalize-construct.mts

[markers]: ../docmark-util-types/src/types/markers.mts

[semver]: https://semver.org

[skip-comment]: ../docmark-util-types/src/types/skip-comment.mts

[sponsor]: https://github.com/sponsors/flex-development

[token-fields]: ../docmark-util-types/src/interfaces/token-fields.mts

[typescript]: https://www.typescriptlang.org

[whitespace]: https://github.com/flex-development/mark/blob/main/packages/mark-util-character/README.md#whitespacecode

[yarn]: https://yarnpkg.com
