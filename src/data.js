export const DATA_KEY = 'sisabaik-data-v2';
export const MITRA_STORE = 'melati';
export const MAX_PER_ORDER = 5;
// Tanpa 0, O, 1, I, L supaya tidak tertukar saat dibacakan.
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

/* ---------- Data contoh ---------- */

function todayAt(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toISOString();
}

export function seed() {
  return {
    stores: [
      { id: 'melati', name: 'Toko Roti Melati' },
      { id: 'senja', name: 'Kafe Senja' },
      { id: 'hikari', name: 'Sushi Hikari' }
    ],
    foods: [
      { id: 'f1', storeId: 'melati', name: 'Roti sobek cokelat', normal: 24000, price: 12000, stock: 2, jam: '19:00', foto: 'roti', url: '' },
      { id: 'f2', storeId: 'melati', name: 'Croissant mentega', normal: 18000, price: 9000, stock: 4, jam: '19:00', foto: 'croissant', url: '' },
      { id: 'f3', storeId: 'melati', name: 'Roti tawar gandum', normal: 22000, price: 13000, stock: 3, jam: '21:00', foto: 'tawar', url: '' },
      { id: 'f4', storeId: 'melati', name: 'Donat gula halus', normal: 8000, price: 4000, stock: 6, jam: '21:00', foto: 'donat', url: '' },
      { id: 'f5', storeId: 'senja', name: 'Donat cokelat meses', normal: 12000, price: 6000, stock: 5, jam: '21:00', foto: 'donatCokelat', url: '' },
      { id: 'f6', storeId: 'senja', name: 'Cinnamon roll', normal: 26000, price: 13000, stock: 2, jam: '21:00', foto: 'cinnamon', url: '' },
      { id: 'f7', storeId: 'hikari', name: 'Salmon maki isi 8', normal: 38000, price: 19000, stock: 4, jam: '19:00', foto: 'maki', url: '' },
      { id: 'f8', storeId: 'hikari', name: 'Nigiri salmon isi 4', normal: 42000, price: 22000, stock: 3, jam: '21:00', foto: 'nigiri', url: '' }
    ],
    orders: [
      {
        id: 'o1', code: 'K7Q-4MZ', foodId: 'f2', foodName: 'Croissant mentega', storeId: 'melati',
        storeName: 'Toko Roti Melati', jam: '19:00', price: 9000, qty: 1,
        status: 'menunggu', createdAt: todayAt('17:42'), takenAt: null
      },
      {
        id: 'o2', code: 'P3T-8XW', foodId: 'f7', foodName: 'Salmon maki isi 8', storeId: 'hikari',
        storeName: 'Sushi Hikari', jam: '19:00', price: 19000, qty: 2,
        status: 'diambil', createdAt: todayAt('16:15'), takenAt: todayAt('17:05')
      }
    ]
  };
}

/* ---------- Penyimpanan ---------- */

export function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.stores) && Array.isArray(d.foods) && Array.isArray(d.orders)) return d;
    }
  } catch (e) { /* data rusak: pakai data contoh */ }
  return seed();
}

export function saveData(d) {
  try { localStorage.setItem(DATA_KEY, JSON.stringify(d)); } catch (e) { /* penyimpanan penuh atau diblokir */ }
}

/* ---------- Format ---------- */

export const rupiah = (n) => 'Rp' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const jam = (t) => t.replace(':', '.');

export function clock(iso) {
  const d = new Date(iso);
  return String(d.getHours()).padStart(2, '0') + '.' + String(d.getMinutes()).padStart(2, '0');
}

export const newId = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function newCode(orders) {
  let code;
  do {
    let s = '';
    for (let i = 0; i < 6; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    code = s.slice(0, 3) + '-' + s.slice(3);
  } while (orders.some((o) => o.code === code));
  return code;
}

export const cleanCode = (v) => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
export const formatCode = (c) => (c.length > 3 ? c.slice(0, 3) + '-' + c.slice(3) : c);
