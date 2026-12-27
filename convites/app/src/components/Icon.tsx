type IconName = 'sparkle' | 'pin' | 'dress' | 'gift' | 'heart' | 'close' | 'arrow' | 'check'

const paths: Record<IconName, React.ReactNode> = {
  sparkle: <><path d="M12 2c.7 5.3 2.7 7.3 8 8-5.3.7-7.3 2.7-8 8-.7-5.3-2.7-7.3-8-8 5.3-.7 7.3-2.7 8-8Z"/><path d="M19 16c.3 2 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1 3-3Z"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  dress: <><path d="M9 3 7 7l2 3-5 10c2 1.3 4.8 2 8 2s6-.7 8-2l-5-10 2-3-2-4-3 2-3-2ZM9 10h6"/></>,
  gift: <><rect x="3" y="10" width="18" height="11" rx="1"/><path d="M2 7h20v3H2zM12 7v14M12 7c-5.5 0-6-4-3.5-4 2 0 3.5 4 3.5 4ZM12 7c5.5 0 6-4 3.5-4-2 0-3.5 4-3.5 4Z"/></>,
  heart: <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.4 1-1a5.5 5.5 0 0 0 0-7.8Z"/>,
  close: <path d="M5 5l14 14M19 5 5 19"/>,
  arrow: <path d="M4 12h16M14 6l6 6-6 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
}

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
