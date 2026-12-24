# docmark-factory-space

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-space%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-space.svg)](https://npmjs.com/package/@flex-development/docmark-factory-space)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-space.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-space?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-space?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-space)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-space)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-space)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-space)](https://bundlephobia.com/package/@flex-development/docmark-factory-space)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] factory to parse whitespace

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factorySpace(effects, ok[, options])`][api-factory]
- [Types](#types)
  - [`Options`][types-options]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes states to parse whitespace.\
The whitespace matcher can be customized.

It uses [`mark-factory-space`][mark-factory-space]
with the parsing types provided by [`docmark-util-types`][docmark-util-types].

## When should I use this?

Use this factory when implementing constructs that consume whitespace, such as indentation or padding.

Whitespace can be consumed with or without emitting a token,
and the number of matching character codes to consume can be limited.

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

Use the factory to define a partial construct that tokenizes comment padding:

```ts
import { factorySpace } from '@flex-development/docmark-factory-space'
import { constants, tt } from '@flex-development/docmark-util-symbol'
import type {
  Effects,
  PartialConstruct,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * The comment padding construct.
 *
 * @const {PartialConstruct} padding
 */
const padding: PartialConstruct = {
  partial: true,

  /**
   * Tokenize comment padding.
   *
   * @this {TokenizeContext}
   *
   * @param {Effects} effects
   *  The context object used to transition the state machine
   * @param {State} ok
   *  The successful tokenization state
   * @param {State} nok
   *  The failed tokenization state
   * @return {State}
   *  The initial state
   */
  tokenize(
    this: TokenizeContext,
    effects: Effects,
    ok: State,
    nok: State
  ): State {
    return factorySpace(effects, ok, {
      max: constants.commentPaddingSizeMin,
      nok,
      type: tt.commentPadding
    })
  }
}
```

Since `constants.commentPaddingSizeMin` is `2` and the limit is exclusive,
the construct consumes a single whitespace code.

Omit `nok` from the factory options when whitespace is optional.

## API

This package exports the identifier [`factorySpace`][api-factory].\
The default export is `factorySpace`.

### `factorySpace(effects, ok[, options])`

Tokenize whitespace.

By default, the factory consumes character codes matched by the [`whitespace`][whitespace] predicate.\
A custom matcher can be supplied through `options.test`.\
The [`eos`][eos] code cannot be matched.

If the initial character code cannot be matched,
the factory switches to `options.nok` when provided, or to `ok` otherwise,
without emitting a token or consuming any character codes.

The limit counts matching character codes, not source offsets or columns.\
Normalized horizontal tabs and their virtual spaces each count as one code.\
For example, a limit of `3` permits at most two (`2`) codes to be consumed; a limit of `1` permits none.\
A limit of `0`, `null`, or `undefined` imposes no bound.

When the limit is `1` and the initial character code matches, an empty token is emitted if a token type is specified.

#### Overloads

```ts
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  options?: Options | null | undefined
): State
```

```ts
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  type?: TokenType | null | undefined,
  max?: number | null | undefined
): State
```

#### Parameters

- `effects` ([`Effects`][effects])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `options` ([`Options`][types-options] | `null` | `undefined`, optional)
  — the tokenization options
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture whitespace as.\
  if omitted, whitespace will be captured without emitting a token
- `max` (`number` | `null` | `undefined`, optional)
  — the maximum number of whitespace codes to consume (exclusive)

#### Returns

([`State`][state]) The initial state

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `Options`

Options for tokenizing whitespace (`interface`).

#### Properties

- `fields` ([`TokenFields`][token-fields] | `null` | `undefined`, optional)
  — the fields to apply to the emitted token
- `max` (`number` | `null` | `undefined`, optional)
  — the maximum number of whitespace codes to consume (exclusive).\
  a value of `0`, `null`, or `undefined` imposes no limit
- `nok` ([`State`][state] | `null` | `undefined`, optional)
  — the failed tokenization state.\
  this state is switched to when no whitespace can be captured.\
  if omitted, the successful tokenization state is used instead
- `test` ([`CodeCheck`][code-check] | `null` | `undefined`, optional)
  — the whitespace matcher
  - **default**: [`whitespace`][whitespace]
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture whitespace as.\
  if omitted, whitespace will be captured without emitting a token

## Project

### Version

docmark-factory-space adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-factory]: #factoryspaceeffects-ok-options

[code-check]: ../docmark-util-types/src/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docmark-util-types]: ../docmark-util-types/README.md

[docmark]: ../../README.md

[effects]: ../docmark-util-types/src/interfaces/effects.mts

[eos]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character/README.md#eoscode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark-factory-space]: https://github.com/flex-development/mark/tree/main/packages/mark-factory-space

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[state]: ../docmark-util-types/src/types/state.mts

[token-fields]: ../docmark-util-types/src/interfaces/token-fields.mts

[token-type]: ../docmark-util-types/src/types/token-type.mts

[types-options]: #options

[typescript]: https://www.typescriptlang.org

[whitespace]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character/README.md#whitespacecode

[yarn]: https://yarnpkg.com
