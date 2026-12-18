/**
 * @file Constructs - markdownComment
 * @module docmark/fixtures/markdown/comment
 */

import factory from '@flex-development/docmark-factory-block'
import { codes } from '@flex-development/docmark-util-symbol'
import type {
  ContinuableConstruct
} from '@flex-development/docmark-util-types'

/**
 * The markdown comment construct.
 *
 * This construct is expected to run at the `comments` content level.
 *
 * @const {ContinuableConstruct} markdownComment
 */
const markdownComment: ContinuableConstruct = factory({
  markers: {
    closer: [codes.hyphenMinus, codes.hyphenMinus, codes.greaterThan],
    opener: [
      codes.lessThan,
      codes.exclamationMark,
      codes.hyphenMinus,
      codes.hyphenMinus
    ]
  }
})

export default markdownComment
