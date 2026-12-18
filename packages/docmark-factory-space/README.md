# docmark-factory-space

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-space%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-space.svg)](https://npmjs.com/package/@flex-development/docmark-factory-space)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-space.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-space?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-space?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-space)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-space)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-space)
[![tree shaking suppport](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-space)](https://bundlephobia.com/package/@flex-development/docmark-factory-space)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[docmark][] factory to parse [whitespace][ws].

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factorySpace(effects, ok[, type][, max])`][api-factory]
- [Types](#types)
- [Contribute](#contribute)

## What is this?

This package exposes states to parse spaces and/or tabs.

## When should I use this?

This package may be useful when making your own docmark extensions.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-factory-space
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factorySpace } from 'https://esm.sh/@flex-development/docmark-factory-space'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factorySpace } from 'https://esm.sh/@flex-development/docmark-factory-space'
</script>
```

## Use

**TODO**: use

## API

This package exports the identifier [`factorySpace`][api-factory].\
There is no default export.

### `factorySpace(effects, ok[, type][, max])`

Tokenize spaces and tabs.

#### Parameters

- `effects` ([`Effects`][effects])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture whitespace as
- `max` (`number` | `null` | `undefined`, optional)
  — the maximum number of spaces/tabs to consume (exclusive)

#### Returns

([`State`][state]) The initial state

## Types

This package is fully typed with [TypeScript][].
It exports no additional types.

## Project

### Version

docmark-factory-space adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

This project has a [code of conduct](../../CODE_OF_CONDUCT.md).
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.
Support long-term stability by sponsoring Flex Development.

[api-factory]: #factoryspaceeffects-ok-type-max

[docmark]: ../../README.md

[effects]: ../docmark-util-types/src/interfaces/effects.mts

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[semver]: https://semver.org

[state]: ../docmark-util-types/src/types/state.mts

[token-type]: ../docmark-util-types/src/types/token-type.mts

[typescript]: https://www.typescriptlang.org

[ws]: https://github.com/micromark/micromark/tree/main/packages/micromark-util-character#markdownlineendingorspacecode

[yarn]: https://yarnpkg.com
