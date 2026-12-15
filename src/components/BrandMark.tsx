import { useId } from 'react'

export interface BrandMarkProps {
  size?: number
  className?: string
}

/**
 * Takeaway Acid Lime squircle app mark:
 * gradient squircle with dark dot and 3-bar audio waveform glyph.
 */
export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  const gradientId = useId()
  const cornerRadius = Math.round(size * 0.25)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ borderRadius: `${cornerRadius}px` }}
      className={`shrink-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BCF759" />
          <stop offset="100%" stopColor="#9CE82D" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <circle cx="20.5" cy="25" r="5.2" fill="#0D1206" />
      <rect x="29.5" y="21" width="4.8" height="22" rx="2.4" fill="#0D1206" />
      <rect x="37.5" y="16" width="4.8" height="27" rx="2.4" fill="#0D1206" />
      <rect x="45.5" y="25" width="4.8" height="14" rx="2.4" fill="#0D1206" />
    </svg>
  )
}

export function AppleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  )
}
