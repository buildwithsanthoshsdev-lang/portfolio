import React from 'react';

/**
 * High-Precision 3D Overlapping Mobius Infinity Logo (Meta-Inspired Premium Format)
 * Features 3-layer dimensional depth:
 *  - Layer 1: Base underpass shadow for realistic physical depth
 *  - Layer 2: Mid-ground sweep with vibrant tech emerald-to-cyan gradient
 *  - Layer 3: Foreground folded ribbon with luminous specular highlight
 */
export default function PingMetaLogo({
  width = 25,
  height = 17,
  className = '',
  idPrefix = 'ping-meta',
  style = {}
}) {
  const g1Id = `${idPrefix}-grad-1`;
  const g2Id = `${idPrefix}-grad-2`;
  const filterId = `${idPrefix}-glow`;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 256 171"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        display: 'inline-block',
        verticalAlign: 'middle',
        flexShrink: 0,
        ...style
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Mid-ground sweep gradient: Meta Royal to Sky Blue */}
        <linearGradient id={g1Id} x1="14%" y1="56%" x2="89%" y2="59%">
          <stop offset="0%" stopColor="#0050c8" />
          <stop offset="35%" stopColor="#0064e1" />
          <stop offset="70%" stopColor="#0078f0" />
          <stop offset="100%" stopColor="#0082fb" />
        </linearGradient>

        {/* Foreground folded loop gradient: Electric Blue to Deep Royal */}
        <linearGradient id={g2Id} x1="54%" y1="83%" x2="54%" y2="39%">
          <stop offset="0%" stopColor="#0082fb" />
          <stop offset="50%" stopColor="#006ef0" />
          <stop offset="100%" stopColor="#004bb5" />
        </linearGradient>

        {/* Ambient luminous glow filter for premium physical presence */}
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#0082fb" floodOpacity="0.4" />
        </filter>
      </defs>

      <g filter={`url(#${filterId})`}>
        {/* Layer 1: Base Underpass Shadow (Creates deep physical layer separation) */}
        <path
          fill="#004bb5"
          d="M27.651 112.136c0 9.775 2.146 17.28 4.95 21.82 3.677 5.947 9.16 8.466 14.751 8.466 7.211 0 13.808-1.79 26.52-19.372 10.185-14.092 22.186-33.874 30.26-46.275l13.675-21.01c9.499-14.591 20.493-30.811 33.1-41.806C161.196 4.985 172.298 0 183.47 0c18.758 0 36.625 10.87 50.3 31.257C248.735 53.584 256 81.707 256 110.729c0 17.253-3.4 29.93-9.187 39.946-5.591 9.686-16.488 19.363-34.818 19.363v-27.616c15.695 0 19.612-14.422 19.612-30.927 0-23.52-5.484-49.623-17.564-68.273-8.574-13.23-19.684-21.313-31.907-21.313-13.22 0-23.859 9.97-35.815 27.75-6.356 9.445-12.882 20.956-20.208 33.944l-8.066 14.289c-16.203 28.728-20.307 35.271-28.408 46.07-14.2 18.91-26.324 26.076-42.287 26.076-18.935 0-30.91-8.2-38.325-20.556C2.973 139.413 0 126.202 0 111.148l27.651.988Z"
        />

        {/* Layer 2: Mid-ground Dimensional Ribbon */}
        <path
          fill={`url(#${g1Id})`}
          d="M21.802 33.206C34.48 13.666 52.774 0 73.757 0 85.91 0 97.99 3.597 110.605 13.897c13.798 11.261 28.505 29.805 46.853 60.368l6.58 10.967c15.881 26.459 24.917 40.07 30.205 46.49 6.802 8.243 11.565 10.7 17.752 10.7 15.695 0 19.612-14.422 19.612-30.927l24.393-.766c0 17.253-3.4 29.93-9.187 39.946-5.591 9.686-16.488 19.363-34.818 19.363-11.395 0-21.49-2.475-32.654-13.007-8.582-8.083-18.615-22.443-26.334-35.352l-22.96-38.352C118.528 64.08 107.96 49.73 101.845 43.23c-6.578-6.988-15.036-15.428-28.532-15.428-10.923 0-20.2 7.666-27.963 19.39L21.802 33.206Z"
        />

        {/* Layer 3: Foreground Overlapping Fold (The iconic 3D twist that creates real spatial depth) */}
        <path
          fill={`url(#${g2Id})`}
          d="M73.312 27.802c-10.923 0-20.2 7.666-27.963 19.39L21.802 33.206C34.48 13.666 52.774 0 73.757 0c12.153 0 24.233 3.597 36.848 13.897 5.8 4.734 11.776 11.332 17.915 19.467-10.22 12.308-20.44 24.616-30.66 36.924-6.356 9.445-12.882 20.956-20.208 33.944l-4.483 7.942C27.53 103.58 20.219 91.56 15.356 81.33 8.356 66.69 4.743 53.64 4.743 40.59c0-10.74 3.12-20.29 9.36-28.66C20.34 3.56 28.91 0 38.48 0c12.33 0 22.92 5.61 34.832 27.802Z"
        />
      </g>
    </svg>
  );
}
