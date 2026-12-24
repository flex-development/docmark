# docmark-util-symbol

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-util-symbol%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-util-symbol.svg)](https://npmjs.com/package/@flex-development/docmark-util-symbol)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-util-symbol.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-util-symbol?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-util-symbol?cache)](https://bundlephobia.com/package/@flex-development/docmark-util-symbol)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-util-symbol)](https://packagephobia.now.sh/result?p=@flex-development/docmark-util-symbol)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-util-symbol)](https://bundlephobia.com/package/@flex-development/docmark-util-symbol)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] utility with symbols

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes character strings, character codes,
and other constants used throughout the [`docmark`][docmark] ecosystem.

It also provides shared dictionaries for comment kinds, source language identifiers, and token types.

## When should I use this?

This package is useful when creating your own [`docmark`][docmark] parsers, compilers, extensions, and utilities.

Use the shared symbols instead of defining your own constants for values used by the parsing and compilation protocols.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-util-symbol
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { chars, codes } from 'https://esm.sh/@flex-development/docmark-util-symbol'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { chars, codes } from 'https://esm.sh/@flex-development/docmark-util-symbol'
</script>
```

## Use

```js
import {
  chars,
  codes,
  constants,
  ev,
  kind,
  lang,
  tt
} from '@flex-development/docmark-util-symbol'

console.log(chars.at) // '@'
console.log(codes.at) // 64
console.log(codes.lf) // 10
console.log(codes.lineFeed) // -4
console.log(constants.tabSize) // 4
console.log(ev.enter) // 'enter'
console.log(kind.block) // 'block'
console.log(lang.typescript) // 'typescript'
console.log(lang.null) // null
console.log(tt.comment) // 'comment'
console.log(tt.commentOpener) // 'commentOpener'
console.log(tt.commentLinePrefix) // 'commentLinePrefix'
console.log(tt.commentPadding) // 'commentPadding'
console.log(tt.commentCloser) // 'commentCloser'
console.log(tt.eoc) // 'eoc'
```

## API

This package exports the identifiers `chars`, `codes`, `constants`, `ev`, `kind`, `lang`, and `tt`.\
There is no default export.

Each identifier is an object mapping strings to values.

The `chars` and `codes` dictionaries have corresponding keys.\
However, not every code is a Unicode code point.

For example, `codes.lf` is the Unicode line feed code point,
whereas `codes.lineFeed` is the normalized line ending code used by `docmark`.
Stream sentinels and normalized whitespace codes may also share the same string representation.

See the [code](./src/) for the exposed data.

## Types

This package is fully typed with [TypeScript][].\
The exported dictionaries have readonly properties with literal value types.\
It exports no additional types.

## Project

### Version

docmark-util-symbol adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docmark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
