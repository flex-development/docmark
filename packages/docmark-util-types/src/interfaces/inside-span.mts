/**
 * @file Interfaces - InsideSpan
 * @module docmark-util-types/interfaces/InsideSpan
 */

import type { Construct } from '@flex-development/docmark-util-types'

/**
 * Resolvers to run after inline markdown text has been parsed.
 */
interface InsideSpan {
  /**
   * The list of objects whose `resolveAll` handlers should be run.
   *
   * @see {@linkcode Construct}
   */
  null?: Pick<Construct, 'resolveAll'>[] | null | undefined
}

export type { InsideSpan as default }
