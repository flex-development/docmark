# docmark-util-types

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-util-types%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-util-types.svg)](https://npmjs.com/package/@flex-development/docmark-util-types)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-util-types.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-util-types?interval=30)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-util-types)](https://packagephobia.now.sh/result?p=@flex-development/docmark-util-types)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

core types and interfaces for [`docmark`][docmark]

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
  - [Registering parser types](#registering-parser-types)
  - [Registering source languages](#registering-source-languages)
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

The shared type system for [`docmark`][docmark],
an extensible toolkit for parsing comments and their contents.

This package defines the contracts for preprocessing input, tokenizing syntax with finite state machines,
composing extensions, integrating markdown syntax, as well as integrating source language syntax.

## When should I use this?

Use this package when implementing a parser, extension, or utility that works with the `docmark` parsing protocol.

This package only provides types.\
For runtime implementations, see [`@flex-development/docmark`][docmark-parser].\
For shared symbols, see [`docmark-util-symbol`][docmark-util-symbol].

See the [examples][] directory for implementations of parsers and extensions.

## Install

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-util-types
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

## Use

Import types directly from `@flex-development/docmark-util-types`:

```ts
import type { Construct, Event, Extension, Token } from '@flex-development/docmark-util-types'
```

### Registering parser types

The parsing protocol is extensible through TypeScript module augmentation.

Custom comment kinds, content types, source language identifiers, token types, and token fields
can be registered by augmenting their corresponding interfaces.

Module augmentations are shared throughout a TypeScript program,
and registered types are not scoped to individual parser instances.

### Registering source languages

A source language extension can register its language identifier and language-specific settings:

```ts
import type {
  Extension,
  LanguageOptions
} from '@flex-development/docmark-util-types'

declare module '@flex-development/docmark-util-types' {
  interface LanguageMap {
    rust: 'rust'
  }

  interface Settings {
    rust?: RustOptions | null | undefined
  }
}

/**
 * Options for parsing Rust comments.
 *
 * @see {@linkcode LanguageOptions}
 *
 * @extends {LanguageOptions}
 */
interface RustOptions extends LanguageOptions {
  /**
   * Whether to parse documentation comments only.
   */
  documentationOnly?: boolean | null | undefined
}

/**
 * The comment parsing settings extension.
 *
 * @see {@linkcode Extension}
 *
 * @const {Extension} settings
 */
const settings: Extension = {
  settings: {
    rust: {
      documentationOnly: true,
      indented: true
    }
  }
}
```

Registering a source language identifier does not register its syntax.\
Language-specific constructs must be provided separately and are responsible for interpreting their settings.

## Types

This package is fully typed with [TypeScript][].\
It only exports interfaces and types.

## Project

### Version

docmark-util-types adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docmark-parser]: ../docmark/README.md

[docmark-util-symbol]: ../docmark-util-symbol/README.md

[docmark]: ../../README.md

[examples]: ../../examples

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
