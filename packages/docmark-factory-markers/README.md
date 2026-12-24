# docmark-factory-markers

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-markers%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-markers.svg)](https://npmjs.com/package/@flex-development/docmark-factory-markers)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-markers.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-markers?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-markers?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-markers)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-markers)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-markers)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-markers)](https://bundlephobia.com/package/@flex-development/docmark-factory-markers)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] factory to parse comment markers

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factoryMarkers(effects, ok, nok, markers)`][api-factory]
  - [`fromString(string)`][api-from-string]
  - [`normalize<T>(marker)`][api-normalize]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes states to parse comment markers,
as well as utilities to create and normalize marker configurations.

It uses [`mark-factory-markers`][mark-factory-markers]
with the default comment marker token type provided by [`docmark-util-symbol`][docmark-util-symbol].

## When should I use this?

This package is useful when implementing constructs that recognize syntactical markers,
such as comment openers, closers, and line prefixes.\
A sequence of character codes and predicates can also be specified instead of implementing a state for each marker.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-factory-markers
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factoryMarkers, fromString } from 'https://esm.sh/@flex-development/docmark-factory-markers'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factoryMarkers, fromString } from 'https://esm.sh/@flex-development/docmark-factory-markers'
</script>
```

## Use

Use the factory to define a partial construct that tokenizes a block comment opener:

```ts
import { factoryMarkers } from '@flex-development/docmark-factory-markers'
import { codes, tt } from '@flex-development/docmark-util-symbol'
import type {
  Code,
  Effects,
  PartialConstruct,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * The opening comment marker construct.
 *
 * @const {PartialConstruct} opener
 */
const opener: PartialConstruct = {
  partial: true,

  /**
   * Tokenize a block comment opener.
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
    return startOpener

    /**
     * Start the comment opener.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function startOpener(this: void, code: Code): State | undefined {
      effects.enter(tt.commentOpener)

      return factoryMarkers(effects, afterOpener, nok, [
        codes.slash,
        codes.asterisk
      ])(code)
    }

    /**
     * Close the comment opener.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function afterOpener(this: void, code: Code): State | undefined {
      effects.exit(tt.commentOpener)
      return ok(code)
    }
  }
}
```

When successfully attempted, the construct produces a `commentOpener` token containing two `commentMarker` tokens.

Use [`fromString`][api-from-string] to create a sequence of literal markers
when individual marker tokens are not required:

```ts
import { fromString } from '@flex-development/docmark-factory-markers'
import type { MarkerSequence } from '@flex-development/docmark-util-types'

/**
 * The opening comment markers.
 *
 * @const {MarkerSequence} markers
 */
const markers: MarkerSequence = fromString('/*')

// markers: [{ code: 47, type: null }, { code: 42, type: null }]
```

## API

This package exports the identifiers [`factoryMarkers`][api-factory], [`fromString`][api-from-string],
and [`normalize`][api-normalize].\
The default export is `factoryMarkers`.

### `factoryMarkers(effects, ok, nok, markers)`

Create a state that tokenizes a sequence of markers.

The returned state consumes each marker in `markers` in order.\
Each marker produces a token using the specified token type, or [`tt.commentMarker`][tt] by default.\
Markers with a token `type` of `null` are consumed without creating tokens.

If the input fails to match on a required marker, tokenization fails without consuming the mismatching character code.\
If failure occurs at an optional marker, tokenization terminates successfully without consuming that character code.

The [`eos`][eos] code cannot be consumed as a marker.

#### Parameters

- `effects` ([`Effects`][effects])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `nok` ([`State`][state])
  — the failed tokenization state
- `markers` ([`CodeCheck`][code-check] | [`Markers`][markers])
  — the marker matcher, code, info object, or sequence

#### Returns

([`State`][state]) The initial state

### `fromString(string)`

Create a marker sequence from a non-empty string.

Each Unicode code point in the string is represented by a marker info object
containing its corresponding character code.\
Each marker has a token `type` of `null`, so matching character codes are consumed without emitting individual tokens.

The string is not preprocessed.

#### Parameters

- `string` (`string`)
  — the marker string

#### Returns

([`MarkerSequence`][marker-sequence]) The marker sequence

### `normalize<T>(marker)`

Normalize a marker configuration.

Marker info objects are returned as-is.\
Marker codes and predicates are converted to info objects.

The default marker token type is not applied during normalization.

#### Type Parameters

- `T` ([`MarkerInfo`][marker-info])
  — the marker info

#### Parameters

- `marker` ([`CodeCheck`][code-check] | [`Marker`][marker] | `T`)
  — the marker matcher, code, or info object

#### Returns

(`T`) The marker info object

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

docmark-factory-markers adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-factory]: #factorymarkerseffects-ok-nok-markers

[api-from-string]: #fromstringstring

[api-normalize]: #normalizetmarker

[code-check]: ../docmark-util-types/src/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docmark-util-symbol]: ../docmark-util-symbol/README.md

[docmark]: ../../README.md

[effects]: ../docmark-util-types/src/interfaces/effects.mts

[eos]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character/README.md#eoscode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark-factory-markers]: https://github.com/flex-development/mark/tree/main/packages/mark-factory-markers

[marker-info]: ../docmark-util-types/src/interfaces/marker-info.mts

[marker-sequence]: ../docmark-util-types/src/types/marker-sequence.mts

[marker]: ../docmark-util-types/src/types/marker.mts

[markers]: ../docmark-util-types/src/types/markers.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[state]: ../docmark-util-types/src/types/state.mts

[tt]: ../docmark-util-symbol/src/tt.mts

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
