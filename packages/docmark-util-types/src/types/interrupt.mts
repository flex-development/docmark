/**
 * @file Type Aliases - Interrupt
 * @module docmark-util-types/types/Interrupt
 */

import type {
  Check,
  Constructs,
  State,
  TokenizeContext
} from '@flex-development/docmark-util-types'

/**
 * Interrupt deals with several constructs, and speculatively tries to tokenize
 * according to those constructs.
 *
 * If a construct succeeds, the `ok` state is switched to.\
 * Otherwise, the interruption fails and the `nok` state is switched to.
 *
 * Like a {@linkcode Check}, any tokens produced are not used and the tokenizer
 * reverts back to its previous state before switching to the next state.
 *
 * > 👉 **Note**: Sets {@linkcode TokenizeContext.interrupt} to `true` when
 * > trying constructs.
 *
 * @see {@linkcode Constructs}
 * @see {@linkcode State}
 *
 * @this {void}
 *
 * @param {Constructs} construct
 *  The construct(s) to try
 * @param {State} ok
 *  The successful tokenization state
 * @param {State | undefined} [nok]
 *  The failed tokenization state
 * @return {State}
 *  The next state
 */
type Interrupt = (
  this: void,
  construct: Constructs,
  ok: State,
  nok?: State | undefined
) => State

export type { Interrupt as default }
