import type * as docmark from '@flex-development/docmark-util-types'
import type {} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContentTypeMap extends docmark.ContentTypeMap {}

  interface ContextMap {
    docmark: docmark.TokenizeContext
  }

  interface EffectorsMap {
    docmark: docmark.Effects
  }
}
