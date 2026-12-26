# docmark

[![github tag](https://img.shields.io/github/v/tag/flex-development/docmark.svg?include_prereleases\&sort=date\&filter=!^docmark*)](https://github.com/flex-development/docmark/releases/latest)
[![codecov](https://codecov.io/gh/flex-development/docmark/graph/badge.svg?token=QDeW8VDq8B)](https://codecov.io/gh/flex-development/docmark)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![conventional commits](https://img.shields.io/badge/-conventional%20commits-fe5196?logo=conventional-commits\&logoColor=ffffff)](https://conventionalcommits.org)
[![typescript](https://img.shields.io/badge/-typescript-3178c6?logo=typescript\&logoColor=ffffff)](https://typescriptlang.org)
[![vitest](https://img.shields.io/badge/-vitest-6e9f18?style=flat\&logo=vitest\&logoColor=ffffff)](https://vitest.dev)
[![yarn](https://img.shields.io/badge/-yarn-2c8ebb?style=flat\&logo=yarn\&logoColor=ffffff)](https://yarnpkg.com)

extensible comment parser with markdown support, positional info, and concrete tokens.

## Contents

- [What is this?](#what-is-this)
  - [Features](#features)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
- [Extensions](#extensions)
  - [`Extension`](#extension)
  - [List of extensions](#list-of-extensions)
  - [Extending comment syntax][extending-comment-syntax]
  - [Creating a docmark extension](#creating-a-docmark-extension)
- [Architecture](#architecture)
  - [Overview](#overview)
  - [Preprocess](#preprocess)
  - [Parse](#parse)
    - [Content types](#content-types)
  - [Postprocess](#postprocess)
- [Examples](#examples)
  - [`jaymark`](#jaymark)
  - [GitHub flavored markdown (GFM)](#github-flavored-markdown-gfm)
  - [Syntax tree](#syntax-tree)
- [Comment syntax](#comment-syntax)
  - [CommonMark](#commonmark)
  - [Grammar](#grammar)
- [Project](#project)
  - [Comparison](#comparison)
  - [Test](#test)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)
  - [Origin](#origin)

## What is this?

<!-- note: this section has to be in sync with the `docmark` readme. -->

`docmark` is an open source comment parser with support for markdown written in TypeScript.\
The parser is implemented as a state machine that emits concrete tokens with positional info.\
External tools and libraries can turn these tokens into different things.

Comment recognition, comment regions, and embedded content parsing can be extended or customized.\
Source language integration is optional.

### Features

- **Extensible comment recognition**\
  Define comment openers, closers, line markers, and continuation syntax
- **Tag-agnostic parsing**\
  Parse comments without prescribing a tag vocabulary, tag semantics, or even the use of tags
- **Source language integration**\
  Coordinate comment recognition with an optional source language parser
- **Source-aware tokenization**\
  Emit concrete tokens with positional information, including comment markers, prefixes, padding, and embedded content
- **CommonMark support**\
  Parse markdown within comments using constructs from [`micromark`][micromark]
- **Embedded content**\
  Define additional content types and parse specialized syntax within comments
- **Extensible type system**\
  Register token types, content types, contexts, and additional fields through TypeScript module augmentation
- **Composable infrastructure**\
  Use individual factories, constructs, and utilities to implement comment and source language parsers

## When should I use this?

Use `docmark` when you need to recognize comments, inspect or transform their contents,
or implement a specialized comment parser.

For example, you might use `docmark` to build:

- Documentation generators
- Comment formatters and linters
- Documentation syntax and style validators
- Comment-based configuration systems
- Source language parsers with structured comment support
- Parsers for existing or custom documentation conventions

Unlike parsers designed around a particular documentation convention,
`docmark` does not require comments to contain tags or adhere to a predefined tag vocabulary.

Use existing syntax extensions when they support the comment syntax you need,
or create your own extensions to recognize additional syntax.

If you need to parse comment content that has already been extracted from source language content,
you can also use `docmark` without enabling comment recognition.

See [§ Comparison][comparison] for more info.

## Install

This package is [ESM only][esm].

In Node.js (version 22+) with [yarn][]:

```sh
yarn add @flex-development/docmark
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { docmark } from 'https://esm.sh/@flex-development/docmark'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { docmark } from 'https://esm.sh/@flex-development/docmark'
</script>
```

## Use

To parse comment content that has already been extracted and normalized:

```ts
import { docmark } from '@flex-development/docmark'
import { constants } from '@flex-development/docmark-util-symbol'
import type { Event } from '@flex-development/docmark-util-types'

/**
 * The comment content.
 *
 * @const {string} value
 */
const value: string = 'Tokenize **comment content**.'

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(value, {
  contentType: constants.contentTypeComment
})

console.dir(events.map(([event, token]) => [
  event,
  token.type,
  token.start,
  token.end
]), { depth: null })
```

The resulting events represent the concrete syntax of the comment content,
including markdown constructs and their positions.

To recognize comments within source language content, register syntax extensions at the `comments` content level.

See [§ Use][use] in the [`docmark`][docmark-parser] readme for more examples.

## API

See [§ API][api] in the [`docmark`][docmark-parser] readme.

## Extensions

`docmark` supports extensions.\
[`Extension`s][extension] change how comments are parsed.

As a user of extensions, refer to each extension's readme for more on how to use them.\
As a (potential) author of extensions, refer to [§ Extending comment syntax][extending-comment-syntax]
and [§ Creating a docmark extension][create-extension].

### `Extension`

Syntax extensions define constructs to try when tokenizing content.\
Constructs are typically organized by content type and initial character code.

They can also disable existing constructs and define additional settings.

Extensions can be provided through `options.extensions` as a single extension, a collection of extensions,
or a function that returns either.

The [builtin extensions][extensions-builtin] are an example.\
See them and [existing extensions][extensions] for inspiration.

### List of extensions

- [`@flex-development/docmark-extension-hashbang`][extension-hashbang]
  — support hashbang comment syntax
- [`@flex-development/docmark-extension-js`][extension-js]
  — support javascript comment syntax
- [`@flex-development/docmark-extension-jsonc`][extension-jsonc]
  — support json comment syntax
- [`@flex-development/docmark-extension-sass`][extension-sass]
  — support sass comment syntax
- [`@flex-development/docmark-extension-shell`][extension-shell]
  — support shell comment syntax
- [`@flex-development/docmark-extension-ts`][extension-ts]
  — support typescript comment syntax
- [`@flex-development/docmark-extension-yaml`][extension-yaml]
  — support yaml comment syntax

### Extending comment syntax

There are several ways to extend the syntax supported by `docmark`:

- Register constructs at the `comments` level to recognize comments
- Register constructs at the `comment` level to recognize comment regions
- Register constructs at the `type` level to recognize type expression syntax
- Register constructs at the markdown content levels to extend embedded markdown syntax
- Register custom content types and initializers to parse other kinds of embedded content

These extensions can be implemented independently and combined.

For example, an extension that recognizes JavaScript-style comments
does not need to define how tags or type expressions are parsed.

Similarly, an extension that recognizes documentation tags
does not need to know which source language the comments came from.

### Creating a docmark extension

Constructs describe syntax using finite state machines.

A construct receives a [tokenization context][tokenize-context]
and a set of [effects][] used to consume character codes and `enter` or `exit` tokens.
Constructs can also attempt other constructs and resolve tokenization events.

`docmark` provides factories and reusable constructs for common tokenization patterns:

- [`docmark-factory-block`][factory-block]
  — block comments
- [`docmark-factory-line`][factory-line]
  — line comments
- [`docmark-factory-identifier`][factory-identifier]
  — identifiers
- [`docmark-factory-markers`][factory-markers]
  — marker sequences
- [`docmark-factory-space`][factory-space]
  — whitespace
- [`docmark-grammar`][grammar]
  — core comment syntax constructs

These packages can be used to implement extensions without implementing every state machine from scratch.

Developers implementing their own constructs should also refer to [`mark`][mark],
the underlying toolkit used by `docmark`.

## Architecture

`docmark` is maintained as a monorepo.\
Many of its internals, which are used in [`@flex-development/docmark`][docmark-parser]
but also useful for developers of extensions or integrations, are available as separate modules.
Each module maintained here is available in [`packages/`][packages].

### Overview

`docmark` is built on [`mark`][mark], a toolkit for implementing extensible parsers and event-based compilers.

The parsing algorithm consists of three phases:

```text
input → preprocess → chunks → parse → events → postprocess → events
```

Unlike parsers that produce a particular syntax tree or output format, `docmark` returns tokenization events.

Consumers can process these events directly or use them to produce a representation suited to their application.

### Preprocess

The preprocessor ([`docmark/src/preprocess.mts`][impl-preprocess]) takes input and turns it into chunks.

A **chunk** is a character code, a slice of a buffer in the form of a string,
or a slice in the form of a tuple for multi-code-point graphemes.
Chunks are used because strings are more efficient storage than character codes, but limited in what they can represent.
For example, the input `hello\nworld👋🏾` is represented as `['hello', -4, 'world', [128075, 127998]]` in chunks.

A character code is often the same as what `String#codePointAt()` yields,
but `docmark` adds meaning to other values as well.\
Line endings and horizontal tabs are normalized.

Preprocessing is configurable through [`PreprocessOptions`][preprocess-options].
It can also be performed independently of parsing.

See [`preprocess`][api-preprocess] for more info.

### Parse

The **parser** ([`docmark/src/parse.mts`][impl-parse]) takes chunks and turns them into events.

An **event** is the start or end of a token amongst other events.
Tokens can "contain" other tokens, even if they're stored in a linked list,
by `enter`ing before and `exit`ing after them.

Tokens are the core of what `docmark` produces:
libraries and other tools can turn them into different things.
Tokens are essentially names attached to a slice of character codes,
such as `eoc` for end of content, `lineEndingBlank` for certain line endings, `codeFenced` for fenced code,
or `summary` for an entire comment summary.

Sometimes, more info is attached to tokens, such as `_open` and `_close` by `attention` (strong, emphasis) to signal
whether the sequence can open or close an attention run.

Certain fields (`contentType`, `next`, and `previous`) are used in many cases: linked tokens for subcontent.
Linked tokens are used because outer constructs are parsed first.\
For example:

```ts
// > *a
//   b*.
```

Given a construct that recognizes line comment syntax, at the `comments` content level:

1. The comment's opening markers and the space after them are parsed first
2. The rest of the line is a `chunkComment` token
3. The comment's continuation markers and the space after them are parsed
4. The rest of the continuation line is another `chunkComment` token

The two `chunkComment` tokens are linked together and the chunks they span are passed through the `comment` tokenizer.\
Then:

1. A `summary` is entered
2. A zero-width `summaryMarker` is entered and exited
3. The first line of normalized comment content is a `chunkMarkdown` token
4. The second line of normalized comment content is another `chunkMarkdown` token
5. The `summary` is exited

The two `chunkMarkdown` tokens are linked together
and the chunks they span are passed through the `document` tokenizer.\
Then:

1. The block quote marker and the space after it are parsed first
2. The rest of the line is a `chunkFlow` token
3. The two spaces on the second line are a `linePrefix`
4. The rest of the continuation line is another `chunkFlow` token

The two `chunkFlow` tokens are linked together and the chunks they span are passed through the `flow` tokenizer.\
Then:

1. The content is represented by `chunkContent` tokens and passed through the `content` tokenizer
2. A paragraph is recognized and its contents are represented by `chunkText` tokens
3. The chunks spanned by the `chunkText` tokens are passed through the `text` tokenizer
4. The attention (emphasis) and data ("raw" characters) are finally parsed

Parsing is performed by content-level tokenizers.

Conceptually:

```mermaid
flowchart TD
    source["Source content"]

    comments["`**comments**
    Comment recognition and boundaries`"]

    language["`**language** (optional)
    Source language parsing and recognition guards`"]

    comment["`**comment**
    Comment regions and normalized content`"]

    markdown["`**Markdown**
    document, flow, content, text, string`"]

    type["`**Type expressions**
    type`"]

    custom["`**Custom syntax**
    Additional content types`"]

    source --> comments
    comments <--> language
    comments -->|Recognized comment content| comment
    comment --> markdown
    comment --> type
    comment --> custom
```

<blockquote>
  <small>
    This diagram represents conceptual content-level relationships, rather than a strict execution sequence.
  </small>
</blockquote>

The default parser runs at the `comments` content level
and determines the boundaries between comments and surrounding source language content.

The `language` content level is optional.
When a language initializer is defined, a live language tokenizer can influence comment recognition
while parsing the surrounding source language content.

Recognized comment content is parsed at the `comment` content level.
This level determines comment regions and delegates embedded markdown content to the corresponding markdown tokenizers.

Additional content levels, including `type`, can be used to parse other kinds of embedded content.

#### Content types

The highest content level is `language`, an optional level representing source language content surrounding comments.\
Constructs run at this level can influence comment recognition
and determine whether recognition should be skipped at the current position.

The next content level, or highest level without source language parsing, is `comments`.\
This level determines the boundaries between comments and other source language content.\
When available, the default `comments` [`Initializer`][initializer] runs a live,
internal `language` parser to assist with comment recognition.

The `comment` content level covers the normalized content within comments,
including comment regions and markdown content.\
By default, only the `summary` construct is registered as a comment region.\
Syntax extensions can disable the default comment summary construct, as well as register new region constructs.

Although not registered by default, a `tag` is also considered a region.\
Certain tags (e.g. `@return`) may contain type metadata (e.g. `{State}`).\
The content inside type metadata is considered `type` expression content.\
No specialized type expression constructs are registered by default.
Instead, the default initializer tokenizes type expression content into a single `typeExpressionValue` token.

The default `micromark` content types are also supported.

`document` is the highest level of markdown content.\
It includes containers (lists, block quotes) and flow.

Containers in markdown come from the margin and include more constructs on the lines that define them.

For example, a block quote with a paragraph inside it:

```markdown
> hello world
```

`flow` represents the sections, such as headings, code, and content, which are parsed per line.
An example is HTML, which has a certain starting condition (such as `<script>` on its own line),
then continues until an end condition is found (such as `</script>`).
If that end condition is never found, the flow continues until the end of the containing content.

`content` is zero or more definitions, followed by zero or one paragraph.
This content level is needed to make certain edge cases around definitions spec compliant.
Definitions are unlike other things in markdown,
in that they behave like `text` because they can contain arbitrary line endings,
but *have* to end at a line ending or end of content.
Otherwise, the definition is instead seen as a paragraph.

The content in markdown first needs to be parsed up to this level to figure out which things are defined,
for the whole document, before continuing on with `text`, as whether a link or image reference forms or not depends on
whether it's defined.

`text` contains phrasing content such as attention (emphasis, strong), media (links, images), and actual text.

`string` is a limited `text`-like content type that only allows character references and escape sequences.
It exists in things such as identifiers (media references, definitions), titles, and URLs.

### Postprocess

The **postprocessor** ([`docmark/src/postprocess.mts`][impl-postprocess]) is a step that takes events,
ensures all their nested content is parsed, and returns the modified events.

Content destined for further tokenization is represented using linked chunk tokens.

Postprocessing replaces these tokens with the events produced by their associated content-level tokenizers.

This process is repeated until no further embedded content can be tokenized.

Postprocessing also resolves container boundaries and removes intermediate end-of-content events.

The resulting event list represents the parsed content.

## Examples

### `jaymark`

[`jaymark`][example-jaymark] demonstrates the use of `docmark`
as infrastructure for implementing a source language parser.

The parser recognizes JSON-like expressions alongside comments, allowing both source language content
and structured comment content to be represented in the resulting event stream.

This example demonstrates how comment parsing and source language parsing
can be composed without treating comments as an afterthought.

### GitHub flavored markdown (GFM)

To support GFM (autolink literals, footnotes, strikethrough, tables, and tasklists),
use [`micromark-extension-gfm`][gfm].\
Say we have a file like this:

```markdown
# GFM

## Autolink literals

www.example.com, https://example.com, and contact@example.com.

## Footnote

A note[^1]

[^1]: Big note.

## Strikethrough

~one~ or ~~two~~ tildes.

## Table

| a | b  |  c |  d  |
| - | :- | -: | :-: |

## Tasklist

* [ ] to do
* [x] done
```

Then do something like this:

```ts
import { docmark } from '@flex-development/docmark'
import { constants } from '@flex-development/docmark-util-symbol'
import type {
  Event,
  Extension,
  Value
} from '@flex-development/docmark-util-types'
import { gfm } from 'micromark-extension-gfm'
import fs from 'node:fs/promises'

/**
 * The value to parse.
 *
 * @const {Value} value
 */
const value: Value = await fs.readFile('example.md')

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = docmark(value, {
  contentType: constants.contentTypeDocument,
  extensions: [gfm() as Extension]
})

console.dir(events.map(([event, token]) => [
  event,
  token.type,
  token.start,
  token.end
]), { depth: null })
```

### Syntax tree

The events produced by `docmark` can be used to construct syntax trees.

[`docast`][docast] provides the companion infrastructure
for representing documentation comments as abstract syntax trees.

## Comment syntax

Unlike markdown, comment syntax is not defined by a single language or specification.

Source languages define how comments begin and end,
while documentation conventions may define additional syntax within comments.

`docmark` separates these concerns, allowing comment recognition and comment content to be configured independently.

### CommonMark

[`CommonMark`][commonmark] describes a standardized markdown syntax.

`docmark` uses CommonMark constructs from [`micromark`][micromark] to parse markdown content within comments.

The markdown initializers are adapted from `micromark`
to integrate with `docmark`'s underlying tokenizer and content-level architecture.

Markdown integration tests exercise CommonMark fixtures
and compare the resulting events with those produced by `micromark`.

### Grammar

`docmark` does not prescribe a complete grammar for comments.

The builtin syntax defines primitives for recognizing comment regions, comment summaries, whitespace,
and type expression content.

Comment recognition is supplied by extensions.
Additional constructs can define specialized comment regions, including documentation tags,
as well as other kinds of embedded content.

Tag recognition is not required, and no particular tag vocabulary or documentation convention is enforced.

See [`docmark-grammar`][grammar] for the core comment syntax constructs.

## Project

### Comparison

There are several other comment parsers and documentation tools in the JavaScript ecosystem.

Although these projects have overlapping use cases, they do not necessarily operate at the same level of abstraction.

Some recognize comments, some parse documentation syntax,
and others produce specialized representations or documentation.

`docmark` provides extensible comment parsing infrastructure
rather than prescribing a particular documentation convention or output format.

Several of the projects below represent the kinds of tools that could be implemented on top of `docmark`.

#### `docmark`

`docmark` provides fine-grained tokenization events with positional information, configurable comment recognition,
extensible comment content parsing, and optional source language integration.

It does not require comments to conform to a documentation convention
and does not impose a particular syntax tree or compilation result.

Use `docmark` when you need control over how comments are recognized, how their contents are parsed,
or how they integrate with surrounding source language content.

#### [`comment-parser`](https://github.com/syavorsky/comment-parser)

`comment-parser` parses JSDoc-style block comments without enforcing tag semantics.
It supports customizable tokenization and stringification of parsed comments.

While both projects allow consumers to define their own tag semantics,
`docmark` also allows consumers to define whether and how tags are recognized,
as well as the syntax used to delimit comments.

##### Verdict

Use `comment-parser` when you need to parse or stringify JSDoc-style comments.\
Use `docmark` when comment recognition or the comment content grammar needs to be extensible.

#### [`comment-regex`](https://github.com/sindresorhus/comment-regex)

`comment-regex` provides regular expressions for matching JavaScript line and block comments.

As its readme notes, it was designed for situations where the cost of using a full parser may be unnecessary.

`docmark` provides an alternative when comment recognition needs to account for source language context,
or when consumers need to parse the contents of recognized comments.

##### Verdict

Use `comment-regex` for simple comment matching.\
Use `docmark` when reliable, context-aware comment recognition or structured comment tokenization is required.

#### [`just-comments`](https://github.com/jtlapp/just-comments)

`just-comments` is a lightweight JavaScript and TypeScript comment parser that identifies the code targeted by comments.

`docmark` focuses on extensible comment recognition and content parsing.
Its optional source language integration allows consumers to implement their own approaches
to associating comments with source language constructs.

##### Verdict

Use `just-comments` when its existing source association behavior meets your needs.\
Use `docmark` when you need to define the comment grammar, source language integration,
or resulting representation yourself.

#### [`jsdoc`](https://github.com/jsdoc/jsdoc)

JSDoc is an API documentation generator for JavaScript.

Its parsing and documentation generation behavior is organized around the JSDoc documentation convention.

`docmark` operates at a lower level.\
It does not enforce JSDoc syntax, tag semantics, or even tag recognition.

A JSDoc-compatible documentation parser could be implemented using `docmark`,
as could parsers supporting entirely different documentation conventions.

##### Verdict

Use JSDoc when you want an existing JavaScript documentation generator.\
Use `docmark` when you need greater control over documentation syntax or are implementing a custom documentation tool.

#### [`node-jsonc-parser`](https://github.com/microsoft/node-jsonc-parser)

`node-jsonc-parser` provides a scanner and fault-tolerant parser for JSON with comments,
along with utilities for inspecting and modifying JSON documents.

Its primary focus is parsing and working with JSON content.

`docmark` can be used to implement source language parsers
that recognize both language expressions and structured comment content.

The [`jaymark`][example-jaymark] example demonstrates this approach using a JSON-like expression grammar.

##### Verdict

Use `node-jsonc-parser` when you need an existing JSONC parser or its document manipulation utilities.\
Use `docmark` when comment content is an integral part of the language
and needs to be parsed alongside the surrounding source language.

#### [`openapi-comment-parser`](https://github.com/bee-travels/openapi-comment-parser)

`openapi-comment-parser` generates OpenAPI specifications from documentation comments and YAML files.

It is an example of the kind of specialized documentation tool that could be implemented using `docmark`.

Syntax extensions could define OpenAPI-specific comment syntax,
while a compiler could transform the resulting events into an OpenAPI document.

Unlike `openapi-comment-parser`, `docmark` does not specialize in generating a particular documentation format.

##### Verdict

`openapi-comment-parser` is no longer maintained.\
Use `docmark` to implement a new and improved OpenAPI comment parser!

#### [`parse-comments`](https://github.com/jonschlinkert/parse-comments)

`parse-comments` extracts and parses JavaScript-style comments, producing structured comment objects with information
such as descriptions, tags, examples, and associated code.

`docmark` exposes lower-level tokenization events
and allows consumers to customize comment recognition and content parsing.

A similar structured representation could be produced by compiling `docmark` events,
without requiring all comments to follow the same syntax or output structure.

##### Verdict

Use `parse-comments` when its JavaScript-style comment syntax and structured output meet your needs.\
Use `docmark` when comment recognition, content parsing, or the resulting representation needs to be extensible.

#### [`tagged-comment-parser`](https://github.com/kristiandupont/tagged-comment-parser)

`tagged-comment-parser` parses comments containing tags with optional associated values.

Its grammar defines where tags may appear and how their values are represented.

`docmark` does not prescribe a tag grammar.\
Consumers can implement similar syntax through extensions,
define entirely different tag syntax, or omit tag recognition altogether.

##### Verdict

Use `tagged-comment-parser` when its tag syntax meets your needs.\
Use `docmark` when you need more control over the grammar or need to recognize additional content types within comments.

#### [`tokenize-comment`](https://github.com/jonschlinkert/tokenize-comment)

`tokenize-comment` parses individual JavaScript block comments
into sections representing descriptions, tags, and code examples.

`docmark` provides extensible comment region recognition
and supports further tokenization of embedded content within those regions.

Rather than prescribing a fixed collection of comment sections,
`docmark` allows consumers to define their own regions and the syntax recognized within them.

##### Verdict

Use `tokenize-comment` when you need to separate JavaScript block comments into predefined sections.\
Use `docmark` when you need configurable comment syntax, extensible comment regions, embedded content parsing,
or support for other comment syntaxes.

#### [`tsdoc`](https://github.com/microsoft/tsdoc)

TSDoc defines a documentation comment standard for TypeScript.

Its reference parser recognizes syntax according to that standard
and supports custom tags within the constraints of the TSDoc grammar.

`docmark` does not prescribe a documentation standard.

Consumers can define their own comment regions, tag syntax, tag semantics, type expression grammar,
and embedded content syntax.

A TSDoc-compatible parser could be implemented using `docmark`,
but consumers are not required to adhere to TSDoc syntax.

##### Verdict

Use TSDoc when interoperability with the TSDoc standard is required.\
Use `docmark` when you need a configurable foundation for implementing documentation comment parsers
and other comment-based tooling.

### Test

This project uses [`vitest`][vitest] to run unit and integration tests.

The test suite exercises individual packages, comment syntax, markdown parsing, and example implementations.

Markdown integration tests also compare tokenization events with those produced by [`micromark`][micromark],
including fixtures from the CommonMark specification.

Run tests with:

```sh
yarn test
```

Run tests with code coverage with:

```sh
yarn test:cov
```

Files included in coverage are subject to per-file thresholds of `100%` for statements, branches, functions, and lines.

Code coverage is reported using [Codecov][].

### Version

docmark adheres to [semver][].\
Packages are versioned independently.

The ecosystem is currently in prerelease development.

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

### Origin

`docmark` originated from the desire to implement a pluggable documentation comment parser
with support for markdown and precise positional information.

Its construct, state, and event model is heavily inspired by [`micromark`][micromark],
and parts of its implementation were adapted from `micromark`.

As development progressed, the underlying parsing primitives were generalized into a separate project, [`mark`][mark].

`docmark` is now built on those primitives,
extending them with comment recognition, comment regions, markdown integration, and optional source language parsing.

The project has since evolved beyond documentation comment parsing,
providing infrastructure for implementing specialized comment parsers
and source language parsers with structured comment support.

[api-preprocess]: ./packages/docmark/README.md#preprocessoptions

[api]: ./packages/docmark/README.md#api

[code-of-conduct]: ./CODE_OF_CONDUCT.md

[codecov]: https://codecov.io/gh/flex-development/docmark

[commonmark]: https://commonmark.org

[comparison]: #comparison

[contributing]: ./CONTRIBUTING.md

[create-extension]: #creating-a-docmark-extension

[docast]: https://github.com/flex-development/docast

[docmark-parser]: ./packages/docmark/README.md

[effects]: ./packages/docmark-util-types/src/interfaces/effects.mts

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[example-jaymark]: ./examples/jaymark/

[extending-comment-syntax]: #extending-comment-syntax

[extension-hashbang]: https://github.com/flex-development/docmark-extension-hashbang

[extension-js]: https://github.com/flex-development/docmark-extension-js

[extension-jsonc]: https://github.com/flex-development/docmark-extension-jsonc

[extension-sass]: https://github.com/flex-development/docmark-extension-sass

[extension-shell]: https://github.com/flex-development/docmark-extension-shell

[extension-ts]: https://github.com/flex-development/docmark-extension-ts

[extension-yaml]: https://github.com/flex-development/docmark-extension-yaml

[extension]: #extension

[extensions-builtin]: ./packages/docmark/src/extensions/

[extensions]: #list-of-extensions

[factory-block]: ./packages/docmark-factory-block/

[factory-identifier]: ./packages/docmark-factory-identifier/

[factory-line]: ./packages/docmark-factory-line/

[factory-markers]: ./packages/docmark-factory-markers/

[factory-space]: ./packages/docmark-factory-space/

[grammar]: ./packages/docmark-grammar/

[gfm]: https://github.com/micromark/micromark-extension-gfm

[impl-parse]: ./packages/docmark/src/parse.mts

[impl-postprocess]: ./packages/docmark/src/postprocess.mts

[impl-preprocess]: ./packages/docmark/src/preprocess.mts

[initializer]: ./packages/docmark-util-types/src/types/initializer.mts

[mark]: https://github.com/flex-development/mark

[micromark]: https://github.com/micromark/micromark

[packages]: ./packages/

[preprocess-options]: ./packages/docmark-util-types/src/interfaces/preprocess-options.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[tokenize-context]: ./packages/docmark-util-types/src/interfaces/tokenize-context.mts

[use]: ./packages/docmark/README.md#use

[vitest]: https://vitest.dev

[yarn]: https://yarnpkg.com
