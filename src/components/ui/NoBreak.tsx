import { Fragment, type ReactNode } from 'react'

/** Términos con guion que no se pueden cortar entre renglones (pedido del cliente: "Wi-" / "Fi"). */
const TERMS = /(Wi-Fi|check-in|check-out)/g

/**
 * Envuelve los términos de `TERMS` en un span `whitespace-nowrap`. Se prefiere a un guion no separable (U+2011):
 * Marcellus no tiene ese glifo y el texto copiado o indexado seguiría siendo "Wi-Fi".
 */
export function noBreak(text: string): ReactNode {
  const parts = text.split(TERMS)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
