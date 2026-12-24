# docmark-grammar

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-grammar%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-grammar.svg)](https://npmjs.com/package/@flex-development/docmark-grammar)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-grammar.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-grammar?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-grammar?cache)](https://bundlephobia.com/package/@flex-development/docmark-grammar)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-grammar)](https://packagephobia.now.sh/result?p=@flex-development/docmark-grammar)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-grammar)](https://bundlephobia.com/package/@flex-development/docmark-grammar)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

core [`docmark`][docmark] constructs

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`blankLine`][api-blank-line]
  - [`region`][api-region]
  - [`summary`][api-summary]
  - [`trailingWhitespace`][api-trailing-whitespace]
  - [`typeExpressionValue`][api-type-expression-value]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes the core grammar constructs used by [`docmark`][docmark].

These constructs are used to recognize blank lines, trailing whitespace, comment regions, comment summaries,
and type expression values.

They provide reusable parsing primitives without imposing a particular documentation convention
or type expression grammar.

## When should I use this?

Use these constructs when implementing comment syntax extensions, custom initializers,
or parsers built on [`docmark`][docmark].

Partial constructs can be used to implement common tokenization patterns,
while registered syntax constructs can be reused when composing custom syntax extensions.

[`@flex-development/docmark`][docmark-parser] already uses constructs from this package.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-grammar
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import {
  blankLine,
  region,
  summary,
  trailingWhitespace,
  typeExpressionValue
} from 'https://esm.sh/@flex-development/docmark-grammar'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import {
    blankLine,
    region,
    summary,
    trailingWhitespace,
    typeExpressionValue
  } from 'https://esm.sh/@flex-development/docmark-grammar'
</script>
```

## Use

The following module demonstrates how [`@flex-development/docmark`][docmark-parser] registers two core constructs:

```ts
import { summary, typeExpressionValue } from '@flex-development/docmark-grammar'
import { constants } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'

/**
 * The `docmark` syntax extension.
 *
 * @see {@linkcode NormalizedExtension}
 *
 * @internal
 *
 * @const {NormalizedExtension} syntax
 */
const syntax: NormalizedExtension = {
  [constants.contentTypeComments]: {},
  [constants.contentTypeComment]: { null: summary },
  [constants.contentTypeType]: { null: typeExpressionValue },
  [constants.extensionFieldDisable]: { null: [] },
  [constants.extensionFieldSettings]: {}
}

export default syntax
```

## API

This package exports the identifiers [`blankLine`][api-blank-line], [`region`][api-region], [`summary`][api-summary],
[`trailingWhitespace`][api-trailing-whitespace], and [`typeExpressionValue`][api-type-expression-value].\
There is no default export.

### `blankLine`

([`PartialConstruct`][partial-construct]) The blank line construct.

A blank line may start at the beginning of stream, after a line ending, or after a `commentLinePrefix` token.

When parsing comments, and there is no active comment, blank lines are considered opaque content.\
Leading whitespace is consumed without emitting a token.\
Otherwise, leading whitespace is captured as a `linePrefix`.

The terminating line ending or end-of-stream code remains unconsumed.

This construct is expected to run at the `comment`, `comments`, or `flow` content level.

### `region`

([`PartialConstruct`][partial-construct]) Attempt a comment region at the current position.

An unprefixed region attempt is made first.\
If the initial attempt fails, a line prefix is then attempted and regions are checked again at the new position,
or the current position if no line prefix is present.

The line prefix is limited to `constants.tabSize - 1` whitespace codes unless the `codeIndented` construct is disabled.

Constructs registered for the `comment` content type are attempted using the
tokenizer's construct selection and ordering rules.

The construct fails without consuming any input if no prefixed or unprefixed region can begin.

This construct is expected to run at the `comment` content level,
at the beginning of a logical comment line or at end of stream.

### `summary`

([`ContinuableConstruct`][continuable-construct] & [`NamedConstruct`][named-construct]) The comment summary construct.

A summary is the initial markdown region of a comment.\
Summary content is only allowed at the beginning of a comment and continues
across subsequent logical comment lines until another region begins or the end of content is reached.

Blank lines may precede a summary.

The construct opens a `summary` token and emits an empty `summaryMarker` token, leaving markdown content unconsumed.

Summary content is not tokenized by this construct, nor its `continuation` construct.\
Markdown chunk creation, region-boundary detection, and continuation routing are handled by the `comment` initializer.

This construct is expected to run at the `comment` content level.

[`@flex-development/docmark`][docmark-parser] registers this construct by default.

### `trailingWhitespace`

([`PartialConstruct`][partial-construct]) The trailing whitespace construct.

Trailing whitespace is recognized when whitespace is immediately followed by a line ending or end of stream.

Whitespace is captured as a `whitespace` token with its `_trailing` field set to `true`.\
If followed by a line ending, the line ending is consumed and captured as a separate `lineEnding` token.

> 👉 **Note**: Blank lines are expected to already be parsed.\
> The construct does not check for blank lines before parse attempts.

### `typeExpressionValue`

([`NamedConstruct`][named-construct] & [`PartialConstruct`][partial-construct]) The type expression value construct.

A type expression value represents unparsed type expression content.\
Non-empty content is captured as a single `typeExpressionValue` token until
the end of the current `type` content stream.

This construct does not interpret or validate type expression syntax.

It is registered as a fallback construct, allowing specialized type expression constructs to take precedence.

This construct is expected to run at the `type` content level.\
It is `partial` so the enclosing type construct remains the tokenizer's `currentConstruct` while the value is parsed.

[`@flex-development/docmark`][docmark-parser] registers this construct by default.

## Types

This package is fully typed with [TypeScript][].

## Project

### Version

docmark-grammar adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-blank-line]: #blankline

[api-region]: #region

[api-summary]: #summary

[api-trailing-whitespace]: #trailingwhitespace

[api-type-expression-value]: #typeexpressionvalue

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[continuable-construct]: ../docmark-util-types/src/interfaces/continuable-construct.mts

[contributing]: ../../CONTRIBUTING.md

[docmark-parser]: ../docmark/README.md

[docmark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[named-construct]: ../docmark-util-types/src/interfaces/named-construct.mts

[partial-construct]: ../docmark-util-types/src/interfaces/partial-construct.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
