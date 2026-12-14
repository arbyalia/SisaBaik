import { useState } from 'react';

// Ilustrasi makanan buatan sendiri, supaya tidak bergantung pada internet.
export const ART = {
  roti: {
    label: 'Roti',
    bg: '#F1E4CF',
    body: (
      <>
        <path d="M9 42c0-13 10-22 23-22s23 9 23 22v4a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill="#C88A4A" />
        <path d="M9 42c0-13 10-22 23-22s23 9 23 22" fill="none" stroke="#9C6532" strokeWidth="2" />
        <path d="M21 29l4 8M32 27v9M43 29l-4 8" stroke="#8A5527" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="9" y="44" width="46" height="2" fill="#E3B57E" />
      </>
    )
  },
  tawar: {
    label: 'Roti tawar',
    bg: '#E9E3D6',
    body: (
      <>
        <path d="M16 52V30c-5-1-7-5-7-9 0-6 9-10 23-10s23 4 23 10c0 4-2 8-7 9v22z" fill="#F4E3C6" stroke="#B9844A" strokeWidth="3" strokeLinejoin="round" />
        <g fill="#C9A77A"><circle cx="25" cy="28" r="1" /><circle cx="36" cy="25" r="1" /><circle cx="31" cy="37" r="1" /><circle cx="40" cy="42" r="1" /><circle cx="23" cy="44" r="1" /></g>
      </>
    )
  },
  croissant: {
    label: 'Croissant',
    bg: '#F3E8D2',
    body: (
      <g fill="#D99B52" stroke="#9C6532" strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="11" cy="44" rx="4" ry="7" transform="rotate(-60 11 44)" />
        <ellipse cx="53" cy="44" rx="4" ry="7" transform="rotate(60 53 44)" />
        <ellipse cx="20" cy="38" rx="7" ry="10" transform="rotate(-38 20 38)" />
        <ellipse cx="44" cy="38" rx="7" ry="10" transform="rotate(38 44 38)" />
        <ellipse cx="32" cy="33" rx="9" ry="13" />
      </g>
    )
  },
  donat: {
    label: 'Donat gula',
    bg: '#E7E2DA',
    body: (
      <>
        <circle cx="32" cy="32" r="20" fill="#C98E52" />
        <circle cx="32" cy="31" r="16" fill="#F7F2EA" />
        <circle cx="32" cy="31" r="8" fill="#C98E52" />
        <circle cx="32" cy="31" r="6" fill="#E7E2DA" />
        <g fill="#FFFFFF"><circle cx="22" cy="40" r="1.4" /><circle cx="44" cy="22" r="1.4" /><circle cx="46" cy="38" r="1.2" /></g>
      </>
    )
  },
  donatCokelat: {
    label: 'Donat cokelat',
    bg: '#EADFE2',
    body: (
      <>
        <circle cx="32" cy="32" r="20" fill="#C98E52" />
        <path d="M16 31a16 16 0 0 1 32 0c0 4-3 3-4 6s-3 5-6 3-5 2-7 1-4-3-7-2-5-1-6-4-2-2-2-4z" fill="#5A3423" />
        <circle cx="32" cy="31" r="8" fill="#C98E52" />
        <circle cx="32" cy="31" r="6" fill="#EADFE2" />
        <g strokeWidth="2.4" strokeLinecap="round">
          <path d="M22 23l3 1" stroke="#FFD23F" /><path d="M39 20l2 2" stroke="#FFFFFF" />
          <path d="M44 30l1 3" stroke="#F2BACB" /><path d="M20 33l2-2" stroke="#FFFFFF" />
          <path d="M27 19l2-1" stroke="#F2BACB" /><path d="M41 37l2-1" stroke="#FFD23F" />
        </g>
      </>
    )
  },
  cinnamon: {
    label: 'Cinnamon roll',
    bg: '#EFE6D8',
    body: (
      <>
        <circle cx="32" cy="32" r="20" fill="#D9A15A" />
        <path d="M32 32m-3 0a3 3 0 1 1 6 0a7 7 0 1 1-14 0a11 11 0 1 1 22 0a15 15 0 1 1-30 0" fill="none" stroke="#8A5527" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 24c6 2 9-3 14 0s9 4 14 1M20 40c5-3 9 2 13-1s8-2 11 1" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </>
    )
  },
  maki: {
    label: 'Maki',
    bg: '#E4E7E1',
    body: (
      <>
        <rect x="6" y="44" width="52" height="6" rx="3" fill="#5B6070" />
        {[19, 45].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="32" r="13" fill="#1F2A2A" />
            <circle cx={cx} cy="32" r="10.5" fill="#FFFFFF" />
            <circle cx={cx} cy="32" r="5" fill="#F08A5D" />
            <circle cx={cx + 3} cy="35" r="2" fill="#7FAE6E" />
          </g>
        ))}
      </>
    )
  },
  nigiri: {
    label: 'Nigiri',
    bg: '#E6E3DD',
    body: (
      <>
        <rect x="12" y="32" width="40" height="17" rx="8.5" fill="#FFFFFF" stroke="#D5D7CF" strokeWidth="1.5" />
        <path d="M8 33c4-9 14-13 24-13s20 4 24 13c-6 3-14 4-24 4S14 36 8 33z" fill="#F08A5D" />
        <path d="M18 25c3 3 4 6 4 10M42 24c-1 4-1 8 0 11" stroke="#FBD3BF" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="27" y="20" width="10" height="29" rx="1" fill="#1F2A2A" />
      </>
    )
  }
};

export function Art({ kind }) {
  const a = ART[kind] || ART.roti;
  return (
    <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="64" height="64" fill={a.bg} />
      {a.body}
    </svg>
  );
}

// Foto makanan: link gambar kalau ada, kalau gagal kembali ke ilustrasi.
export function FoodPhoto({ food }) {
  const [broken, setBroken] = useState('');
  if (food.url && broken !== food.url) {
    return <img src={food.url} alt="" loading="lazy" onError={() => setBroken(food.url)} />;
  }
  return <Art kind={food.foto} />;
}
