import type { ConstructRecord } from '@flex-development/docmark-util-types'
import type { ContainerPhase } from '@flex-development/jaymark'

declare module '@flex-development/docmark-util-types' {
  interface ContainerState {
    /**
     * Whether syntax is malformed.
     */
    malformed?: boolean | null | undefined

    /**
     * The object member stack.
     *
     * Each item is a tuple where the first value is the original `exit` event
     * index of the object member, the second value is the object member token,
     * and the last value is the persistent state of the member's field value.
     *
     * @see {@linkcode Token}
     */
    members?: [number, Token, ContainerState?][] | undefined

    /**
     * The current container expression phase.
     *
     * @see {@linkcode ContainerPhase}
     */
    phase?: ContainerPhase

    /**
     * For array expressions, whether a sparse element was encountered.
     */
    sparse?: boolean | null | undefined
  }

  interface Extension {
    /**
     * The record of constructs to try at the `expression` level.
     *
     * @see {@linkcode ConstructRecord}
     */
    expression?: ConstructRecord | undefined
  }

  interface TokenTypeMap {
    arrayExpression: 'arrayExpression'
    arrayMarker: 'arrayMarker'
    booleanExpression: 'booleanExpression'
    escapeMarker: 'escapeMarker'
    fieldSeparator: 'fieldSeparator'
    hexEscape: 'hexEscape'
    hexEscapeValue: 'hexEscapeValue'
    identifier: 'identifier'
    nulEscape: 'nulEscape'
    nulEscapeValue: 'nulEscapeValue'
    nullExpression: 'nullExpression'
    numberExpression: 'numberExpression'
    objectExpression: 'objectExpression'
    objectMarker: 'objectMarker'
    objectMember: 'objectMember'
    operand: 'operand'
    signOperator: 'signOperator'
    stringExpression: 'stringExpression'
    stringMarker: 'stringMarker'
    unexpectedValue: 'unexpectedValue'
    unicodeEscape: 'unicodeEscape'
    unicodeEscapeValue: 'unicodeEscapeValue'
    unsignedNumber: 'unsignedNumber'
    valueSeparator: 'valueSeparator'
  }

  interface Token {
    /**
     * Whether syntax is malformed.
     */
    malformed?: boolean | null | undefined

    /**
     * For array expressions, whether a sparse element was encountered.
     */
    sparse?: boolean | null | undefined

    /**
     * For value separators, whether the separator is trailing.
     */
    trailing?: boolean | null | undefined

    /**
     * The string value of the token.
     *
     * @internal
     */
    value?: string | null | undefined
  }
}
