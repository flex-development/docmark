import type * as docmark from '@flex-development/docmark-util-types'
import type {} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContentTypeMap extends docmark.ContentTypeMap {
    source: 'source'
  }

  interface ContextMap {
    docmark: docmark.TokenizeContext
  }

  interface Token extends docmark.Token {}
}
