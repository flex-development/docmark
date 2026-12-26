# docmark-factory-identifier

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-factory-identifier%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-factory-identifier.svg)](https://npmjs.com/package/@flex-development/docmark-factory-identifier)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-factory-identifier.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-factory-identifier?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-factory-identifier?cache)](https://bundlephobia.com/package/@flex-development/docmark-factory-identifier)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-factory-identifier)](https://packagephobia.now.sh/result?p=@flex-development/docmark-factory-identifier)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-factory-identifier)](https://bundlephobia.com/package/@flex-development/docmark-factory-identifier)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] factory to parse identifiers

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factoryIdentifier(effects, ok, nok[, type])`][api-factory]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes states to parse identifiers.

It uses [`mark-factory-identifier`][mark-factory-identifier]
with the default identifier token type provided by [`docmark-util-symbol`][docmark-util-symbol].

## When should I use this?

This package is useful when implementing constructs that recognize identifiers, such as namepaths and tag names.

Use this factory when the identifier character rules match those of your grammar.\
Implement a custom construct when your grammar has different identifier rules.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-factory-identifier
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factoryIdentifier } from 'https://esm.sh/@flex-development/docmark-factory-identifier'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factoryIdentifier } from 'https://esm.sh/@flex-development/docmark-factory-identifier'
</script>
```

## Use

Use the factory to define an identifier construct and register it as a type expression construct:

```ts
import { parse, postprocess } from '@flex-development/docmark'
import { factoryIdentifier } from '@flex-development/docmark-factory-identifier'
import { codes, ev, tt } from '@flex-development/docmark-util-symbol'
import type {
  Effects,
  Event,
  NamedConstruct,
  ParseContext,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * The identifier construct.
 *
 * @const {NamedConstruct} identifier
 */
const identifier: NamedConstruct = {
  name: tt.identifier,

  /**
   * Tokenize an identifier.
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
    return factoryIdentifier(effects, ok, nok)
  }
}

/**
 * The parse context.
 *
 * @const {ParseContext} parser
 */
const parser: ParseContext = parse({
  extensions: {
    type: { null: identifier }
  }
})

/**
 * The type expression tokenization context.
 *
 * @const {TokenizeContext} context
 */
const context: TokenizeContext = parser.type()

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = postprocess(context.write(['$value_2', codes.eos]))

/**
 * The identifiers.
 *
 * @const {string[]} identifiers
 */
const identifiers: string[] = events
  .filter(([event, token]) => event === ev.exit && token.type === tt.identifier)
  .map(([, token, self]) => self.sliceSerialize(token))

// identifiers: ['$value_2']
```

## API

This package exports the identifier [`factoryIdentifier`][api-factory].\
The default export is `factoryIdentifier`.

### `factoryIdentifier(effects, ok, nok[, type])`

Tokenize an identifier.

The first character code must satisfy the [`idStart`][id-start] predicate.\
Subsequent character codes must satisfy the [`idContinue`][id-continue] predicate.

If the first character code is invalid, the `nok` state is switched to,
and tokenization fails without consuming the code.\
Otherwise, character codes are consumed until the first character code that cannot continue the identifier is reached.\
The `ok` state is then switched to, leaving that code unconsumed.

When a string token `type` is provided, a token of the specified type spanning the identifier is created.\
When `undefined`, an `identifier` token spanning the identifier is created.\
When `null`, the identifier is consumed without creating a token.

#### Parameters

- `effects` ([`Effects`][effects])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `nok` ([`State`][state])
  — the failed tokenization state
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture the identifier as.\
  if `undefined`, defaults to [`tt.identifier`][tt]

#### Returns

([`State`][state]) The initial state

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

docmark-factory-identifier adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-factory]: #factoryidentifiereffects-ok-nok-type

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[docmark-util-symbol]: ../docmark-util-symbol/README.md

[docmark]: ../../README.md

[effects]: ../docmark-util-types/src/interfaces/effects.mts

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[id-continue]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character/README.md#idcontinuecode

[id-start]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character/README.md#idstartcode

[mark-factory-identifier]: https://github.com/flex-development/mark/tree/main/packages/mark-factory-identifier

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[state]: ../docmark-util-types/src/types/state.mts

[token-type]: ../docmark-util-types/src/types/token-type.mts

[tt]: ../docmark-util-symbol/src/tt.mts

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
