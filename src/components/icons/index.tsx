import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }
const base = (size: number, p: P) => ({
  width: size,
  height: size,
  'aria-hidden': true as const,
  focusable: false as const,
  ...p,
})

/** Paths copiados del diseño (design/extracted/*). */
export function WhatsAppIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.3-1.65a11.86 11.86 0 0 0 5.74 1.47h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.42-8.34zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.43-9.88 9.9-9.88a9.83 9.83 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  )
}

export function MailIcon({ size = 18, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6.5L20.5 7" />
    </svg>
  )
}

export function AirbnbIcon({ size = 18, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M12 2.6c-2.2 0-3.4 3-5.3 7.3C5.3 13 3.4 16.8 3.4 18.4c0 1.9 1.5 3.3 3.3 3.3 1.9 0 3.7-1.4 5.3-3.2 1.6 1.8 3.4 3.2 5.3 3.2 1.8 0 3.3-1.4 3.3-3.3 0-1.6-1.9-5.4-3.3-8.5C15.4 5.6 14.2 2.6 12 2.6z" />
      <path d="M12 18.5c-1.3-1.6-2.4-3.4-2.4-4.8a2.4 2.4 0 0 1 4.8 0c0 1.4-1.1 3.2-2.4 4.8z" />
    </svg>
  )
}

export function InstagramIcon({ size = 19, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function FacebookIcon({ size = 19, ...p }: P) {
  return (
    <svg {...base(size, p)} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" />
    </svg>
  )
}

export function CheckIcon({ size = 18, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  )
}

export function CloseIcon({ size = 20, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ChevronIcon({ size = 22, dir = 'right', ...p }: P & { dir?: 'left' | 'right' }) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

export function HomeIcon({ size = 18, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 11.5L12 4l9 7.5" />
      <path d="M5.5 10v10h13V10" />
    </svg>
  )
}

export function PencilIcon({ size = 16, ...p }: P) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <path d="M13.5 6.5l4 4" />
    </svg>
  )
}

/** Persona del ícono de capacidad (diseño: moPaxWave con delay i*0.22s). */
export function PaxIcons({ count, size = 18 }: { count: number; size?: number }) {
  return (
    <span className="text-teal inline-flex gap-1" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 14 14"
          fill="currentColor"
          className="animate-mo-pax"
          style={{ animationDelay: `${(i * 0.22).toFixed(2)}s` }}
        >
          <circle cx="7" cy="3.6" r="3" />
          <path d="M.8 14c0-3.6 2.6-5.8 6.2-5.8s6.2 2.2 6.2 5.8z" />
        </svg>
      ))}
    </span>
  )
}

/**
 * Íconos de línea (24×24, trazo 1.8) para la franja "Incluido en tu estadía", distancias y distribución.
 * Mismo lenguaje visual que el resto de los íconos del diseño.
 */
const LINE_PATHS = {
  bed: [
    'M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7',
    'M3 15h18',
    'M3 18v2M21 18v2',
    'M6.5 9V7.5A1.5 1.5 0 0 1 8 6h2.5A1.5 1.5 0 0 1 12 7.5V9',
  ],
  wifi: [
    'M2.5 9a14 14 0 0 1 19 0',
    'M5.5 12.5a9.5 9.5 0 0 1 13 0',
    'M8.7 16a5 5 0 0 1 6.6 0',
    'M12 19.5h.01',
  ],
  linens: ['M5 4h14v4H5z', 'M6 8v12h12V8', 'M9 12h6M9 15.5h6'],
  cleaning: [
    'M14 3l-4.5 9',
    'M6 12.5h8.5L16 21H5z',
    'M8.5 16.5V21M11.5 16.5V21',
    'M18 4.5v2M17 5.5h2M20 9v1.6M19.2 9.8h1.6',
  ],
  coffee: [
    'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z',
    'M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16',
    'M8 3.5c-.6.9.6 1.6 0 2.5M12 3.5c-.6.9.6 1.6 0 2.5',
  ],
  washer: [
    'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z',
    'M4 7.5h16',
    'M7 5.2h.01M10 5.2h.01',
    'M12 9.8a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2z',
  ],
  dishes: ['M4 20V8l2-4h12l2 4v12z', 'M4 8h16', 'M8 12.5h8', 'M12 12.5V17'],
  luggage: [
    'M7 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
    'M9.5 7V4.5h5V7',
    'M9 11v5M15 11v5',
    'M8 20v1.5M16 20v1.5',
  ],
  lock: ['M6 11h12v9H6z', 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3', 'M12 14.5v2.5'],
  pin: [
    'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z',
    'M12 7.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z',
  ],
  car: [
    'M5 16.5V12l2-5h10l2 5v4.5',
    'M3.5 16.5h17',
    'M5 12h14',
    'M7 16.5v2M17 16.5v2',
    'M7.5 14.2h.01M16.5 14.2h.01',
  ],
  walk: ['M13 4.2a1.6 1.6 0 1 1 0 .1', 'M10 21l2-6 3 3v3', 'M12 15l-1-5 4 1 2 3', 'M11 10l-3 2v3'],
  cart: ['M3 4h2.5l2.2 10.5h10.6L20.5 7H6.4', 'M9 19a1.3 1.3 0 1 1 0 .1M17 19a1.3 1.3 0 1 1 0 .1'],
  bus: [
    'M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v12H4.5V5A1.5 1.5 0 0 1 6 3.5z',
    'M4.5 11.5h15',
    'M7.5 14.5h.01M16.5 14.5h.01',
    'M6.5 17v2.5M17.5 17v2.5',
  ],
  plane: [
    'M21 15.5l-8.5-4.5V5a1.5 1.5 0 0 0-3 0v6L3 15.5v2l6.5-2v3.5L7.5 20.5v1.5l4-1 4 1v-1.5l-2-1.5V15.5l7.5 2z',
  ],
  ship: [
    'M3 17.5c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0',
    'M5 14.5l-1-4h16l-1 4',
    'M7.5 10.5V7h9v3.5',
    'M12 7V4',
  ],
  question: [
    'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',
    'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6',
    'M12 17h.01',
  ],
} as const
export type LineIconName = keyof typeof LINE_PATHS

export function LineIcon({ name, size = 24, ...p }: P & { name: LineIconName }) {
  return (
    <svg
      {...base(size, p)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {LINE_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function BedIcon(props: P) {
  return <LineIcon {...props} name="bed" />
}
