# docmark-util-subtokenize

[![github release](https://img.shields.io/github/v/release/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=docmark-util-subtokenize%40*)](https://github.com/flex-development/docmark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/docmark-util-subtokenize.svg)](https://npmjs.com/package/@flex-development/docmark-util-subtokenize)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/docmark-util-subtokenize.svg)](https://www.npmcharts.com/compare/@flex-development/docmark-util-subtokenize?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/docmark-util-subtokenize?cache)](https://bundlephobia.com/package/@flex-development/docmark-util-subtokenize)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/docmark-util-subtokenize)](https://packagephobia.now.sh/result?p=@flex-development/docmark-util-subtokenize)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/docmark-util-subtokenize)](https://bundlephobia.com/package/@flex-development/docmark-util-subtokenize)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/docmark)](LICENSE.md)

[`docmark`][docmark] utility to tokenize subtokens

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`subtokenize(events)`][api-subtokenize]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a utility to tokenize embedded content in a [`docmark`][docmark] event stream.

Chunk tokens that represent embedded content are replaced with events produced by a child tokenizer.

It uses [`mark-util-subtokenize`][mark-util-subtokenize]
with the parsing types provided by [`docmark-util-types`][docmark-util-types].

## When should I use this?

This package is useful when implementing parsers that delegate tokenization to different content-level tokenizers.

Use this utility during postprocessing,
after the parent tokenizer has produced its events and before passing them to a compiler.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/docmark-util-subtokenize
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { subtokenize } from 'https://esm.sh/@flex-development/docmark-util-subtokenize'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { subtokenize } from 'https://esm.sh/@flex-development/docmark-util-subtokenize'
</script>
```

## Use

Repeatedly tokenize embedded content during postprocessing:

```ts
import { subtokenize } from '@flex-development/docmark-util-subtokenize'
import type { Event } from '@flex-development/docmark-util-types'

/**
 * Postprocess events.
 *
 * This function repeatedly calls {@linkcode subtokenize}
 * until no further embedded content can be tokenized.
 *
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {Event[]}
 *  The list of changed events
 */
function postprocess(this: void, events: Event[]): Event[] {
  while (!subtokenize(events)); // tokenize subtokens.
  return events
}
```

A comment parser like [`@flex-development/docmark`][docmark-parser] uses linked `chunkComment` tokens
to represent comment content that spans multiple lines.\
Other tokens, such as `commentLinePrefix` tokens, remain in the event stream while the embedded content is tokenized.

When no source language parser is provided, `chunkLanguage` tokens also remain in the event stream.

Additional postprocessing, such as resolving markdown containers and removing intermediate end-of-content events,
is the responsibility of the parser.

## API

This package exports the identifier [`subtokenize`][api-subtokenize].\
The default export is `subtokenize`.

### `subtokenize(events)`

Tokenize embedded content.

Some tokens declare a [`ContentType`][content-type].\
These tokens do not contain fully parsed content themselves.
Tokens with a `chunk*` (i.e. `chunkMarkdown`, `chunkDocument`, `chunkFlow`) type and `contentType` act as containers
for another tokenizer.

For example:

```txt
comment
└─ chunkComment
```

A `chunkComment` token may contain embedded syntax.\
This function replaces those chunk tokens with the events produced by their child tokenizer.

Linked chunks are handled as one logical stream, but child events are spliced back into the same positions
as the original chunk tokens.\
This preserves surrounding events such as ones for `commentLinePrefix`.

Chunk tokens whose content types do not have a corresponding tokenizer factory in their parsing context are skipped.\
For example, `chunkLanguage` tokens remain in the event stream when no source language parser is provided.

The algorithm has three phases:

1. Feed linked chunk tokens to a child tokenizer
2. Determine which child events belong to each linked token
3. Replace `chunk*` events with their corresponding child events

Chunk tokens must occur as adjacent `enter` and `exit` event pairs.\
Their `type` must match the expression `/^chunk[\dA-Z]/`.\
Linked chunk tokens must occur in source order and belong to the same parent chunk stream.

By default, linked chunks on the same line must be contiguous.\
When excluding content within a line, a new linked chain must be started after the excluded content.\
Gaps at boundaries, such as excluded line prefixes, are accounted for by defining the child tokenizer's skip points.

A child tokenizer is created when needed, or reused if one has already been attached to the first chunk token.
Chunks with an attached tokenizer are assumed to have already been written to the child tokenizer.

> 👉 **Note**: Mutates `events`.\
> The child tokenizer's event list is cleared after its events are reconciled into the parent event stream.

#### Parameters

- `events` ([`Event[]`][event])
  — the current list of events

#### Returns

(`boolean`) Whether no embedded content was processed

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

docmark-util-subtokenize adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-subtokenize]: #subtokenizeevents

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[content-type]: ../docmark-util-types/src/types/content-type.mts

[contributing]: ../../CONTRIBUTING.md

[docmark-parser]: ../docmark/README.md

[docmark-util-types]: ../docmark-util-types/README.md

[docmark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[event]: ../docmark-util-types/src/types/event.mts

[mark-util-subtokenize]: https://github.com/flex-development/mark/tree/main/packages/mark-util-subtokenize

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
