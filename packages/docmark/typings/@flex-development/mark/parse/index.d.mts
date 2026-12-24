import type * as docmark from '@flex-development/docmark-util-types'
import type {} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContainerState extends docmark.ContainerState {}

  interface ContentTypeMap extends docmark.ContentTypeMap {
    source: 'source'
  }

  interface ContextMap {
    tokenize: docmark.TokenizeContext
  }

  interface EffectorsMap {
    docmark: docmark.Effects
  }

  interface TokenFields extends docmark.TokenFields {}

  interface TokenTypeMap extends docmark.TokenTypeMap {}
}
