import type { SVGProps } from 'react';

/** Monogramme RH dans un hub/orbite. Reconstruction vectorielle propre. */
export default function Logo({ size = 34, ...p }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
      <defs>
        <linearGradient id="rh-g" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E0FF" />
          <stop offset="0.55" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" stroke="url(#rh-g)" strokeWidth="1.5" opacity="0.5" />
      <circle cx="24" cy="24" r="15.5" stroke="url(#rh-g)" strokeWidth="2" />
      <circle cx="45" cy="24" r="2.4" fill="#00E0FF" />
      <circle cx="24" cy="3" r="1.8" fill="#8B5CF6" />
      <path
        d="M17 16.5h4.7c2.9 0 4.8 1.6 4.8 4.1 0 1.8-1 3.1-2.6 3.7l3 6.7h-3.3l-2.6-6.1H20v6.1h-3V16.5Zm3 6.2h1.6c1.3 0 2.1-.7 2.1-1.9s-.8-1.8-2.1-1.8H20v3.7Z"
        fill="url(#rh-g)"
      />
      <path d="M27.6 16.5h2.9v5.9h.2l3.4-5.9h.3v15.2h-3v-5.8h-.2l-3.6 5.8h-.2V16.5Z" fill="#E6EDF3" opacity="0.9" />
    </svg>
  );
}
