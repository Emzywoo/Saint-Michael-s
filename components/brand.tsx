import Link from "next/link";

export function Emblem() {
  return <svg width="38" height="42" viewBox="0 0 42 46" fill="none" aria-hidden="true">
    <path d="M21 2.5c5.5 3.4 11.3 4.2 17 4.5v13.4c0 10.2-6.7 17.8-17 22.5C10.7 38.2 4 30.6 4 20.4V7c5.7-.3 11.5-1.1 17-4.5Z" fill="currentColor"/>
    <path d="M21 10.5v16.8m-5.5-11.3h11" stroke="#faf5e8" strokeWidth="2.1" strokeLinecap="round"/>
    <path d="M11 26.3c3.8-.2 7.2.5 10 2.6 2.8-2.1 6.2-2.8 10-2.6v5.1c-4-.1-7 .9-10 3.1-3-2.2-6-3.2-10-3.1v-5.1Z" fill="#d3a85b"/>
  </svg>;
}

export function Brand({ dark = false }: { dark?: boolean }) {
  return <Link className={'brand' + (dark ? ' brand--inverse' : '')} href="/" aria-label="St. Michael’s school homepage">
    <Emblem />
    <span><strong>St. Michael’s</strong><small>Nursery &amp; Primary School</small></span>
  </Link>;
}
