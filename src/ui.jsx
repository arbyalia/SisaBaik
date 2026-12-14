import { useEffect, useState } from 'react';
import { FoodPhoto } from './art.jsx';
import { rupiah } from './data.js';

export function PhotoSticker({ food, size = 'md' }) {
  return (
    <span className={`photo photo-${size}`}>
      <span className="photo-inner"><FoodPhoto food={food} /></span>
      <span className="sticker num">{rupiah(food.price)}</span>
    </span>
  );
}

export function NormalPrice({ value }) {
  return <s className="normal num" aria-label={`Harga normal ${rupiah(value)}`}>{rupiah(value)}</s>;
}

export function Stock({ stock }) {
  if (stock <= 0) return <span className="stock out">Habis</span>;
  return <span className={`stock${stock <= 2 ? ' low' : ''}`}>Sisa {stock}</span>;
}

export function Toast({ toast }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!toast) return undefined;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(t);
  }, [toast]);
  return (
    <div className={`toast${visible ? ' show' : ''}`} role="status" aria-live="polite">
      {toast ? toast.msg : ''}
    </div>
  );
}
