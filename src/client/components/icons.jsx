import React from 'react'

const paths = {
  board: 'M3 4.5h4v11H3zM8.5 4.5h4v7h-4zM14 4.5h3v4.5h-3z',
  cockpit: 'M3 4h9v7H3zM8 9h9v7H8z',
  search: 'M9 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM13.5 13.5 17 17',
  preview: 'M3 4.5h14v11H3zM3 7.5h14M5.5 6h.01M7.5 6h.01',
  sidebar: 'M3 4h14v12H3zM7.5 4v12',
  close: 'M5.5 5.5l9 9M14.5 5.5l-9 9',
  plus: 'M10 4.5v11M4.5 10h11',
  chevronRight: 'M8 5l5 5-5 5',
  chevronDown: 'M5 8l5 5 5-5',
  chevronLeft: 'M12 5l-5 5 5 5',
  external: 'M11 4h5v5M16 4l-7 7M14 11.5V16H4V6h4.5',
  reload: 'M15.5 10a5.5 5.5 0 1 1-1.7-4M15.5 4v3.5H12',
  maximize: 'M4 8V4h4M16 8V4h-4M4 12v4h4M16 12v4h-4',
  restore: 'M8 4v4H4M12 4v4h4M8 16v-4H4M12 16v-4h4',
  arrowUpRight: 'M6 14L14 6M7 6h7v7',
  tile: 'M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z',
  check: 'M4.5 10.5l3.5 3.5 7.5-8',
  archive: 'M3.5 4.5h13v3h-13zM4.5 7.5v8h11v-8M8 10.5h4',
  folder: 'M3 5.5h5l1.5 1.5H17v8.5H3z',
  spark: 'M10 3v4M10 13v4M3 10h4M13 10h4',
  trash: 'M4.5 6h11M8 6V4.5h4V6M6 6l.7 9.5h6.6L14 6',
  dots: 'M5 10h.01M10 10h.01M15 10h.01',
  sessions: 'M4 5h12M4 10h12M4 15h7',
  branch: 'M6 4v8.5M6 12.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM14 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 7.5c0 3-3 3.5-8 5',
  grip: 'M7.5 5h.01M12.5 5h.01M7.5 10h.01M12.5 10h.01M7.5 15h.01M12.5 15h.01',
}

export function Icon({ name, size = 16, className, strokeWidth = 1.5 }) {
  const d = paths[name]
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  )
}

/** The sidebar panel-list glyph: a 2×2 board with one lit cell. */
export function PanelGlyph({ size = 16, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="3.5" width="6" height="5.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="3.5" width="6" height="5.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="11" width="6" height="5.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="11"
        y="11"
        width="6"
        height="5.5"
        rx="1.6"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}
