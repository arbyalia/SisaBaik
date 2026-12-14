import { useCallback, useEffect, useState } from 'react';
import { DATA_KEY, MAX_PER_ORDER, MITRA_STORE, loadData, newCode, newId, saveData, seed } from './data.js';
import { Toast } from './ui.jsx';
import { Browse, MyOrders } from './Buyer.jsx';
import { Manage, MatchCode } from './Mitra.jsx';

const UI_KEY = 'sisabaik-ui-v2';

function loadUi() {
  const base = { role: 'pembeli', tabPembeli: 'makanan', tabMitra: 'kelola' };
  try { return { ...base, ...JSON.parse(localStorage.getItem(UI_KEY)) }; } catch (e) { return base; }
}

const TABS = {
  pembeli: [['makanan', 'Makanan'], ['pesanan', 'Pesanan saya']],
  mitra: [['kelola', 'Kelola makanan'], ['kode', 'Cocokkan kode']]
};

export default function App() {
  const [db, setDb] = useState(loadData);
  const [ui, setUi] = useState(loadUi);
  const [toast, setToast] = useState(null);

  useEffect(() => { saveData(db); }, [db]);
  useEffect(() => {
    try { localStorage.setItem(UI_KEY, JSON.stringify(ui)); } catch (e) { /* abaikan */ }
  }, [ui]);

  // Kalau Pembeli dan Mitra dibuka di dua tab, perubahan ikut tampil.
  useEffect(() => {
    const onStorage = (e) => { if (e.key === DATA_KEY) setDb(loadData()); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const notify = useCallback((msg) => setToast((t) => ({ msg, n: (t ? t.n : 0) + 1 })), []);
  const storeName = (id) => (db.stores.find((s) => s.id === id) || { name: '' }).name;

  const tab = ui.role === 'pembeli' ? ui.tabPembeli : ui.tabMitra;
  const setTab = (t) => setUi((u) => (u.role === 'pembeli' ? { ...u, tabPembeli: t } : { ...u, tabMitra: t }));

  /* ---------- Aksi ---------- */

  function placeOrder(foodId, qty) {
    const f = db.foods.find((x) => x.id === foodId);
    if (!f || f.stock <= 0) return { error: 'Makanan ini sudah habis.' };
    if (!Number.isInteger(qty) || qty < 1) return { error: 'Isi jumlah minimal 1.' };
    if (qty > f.stock) return { error: `Stok tinggal ${f.stock}. Kurangi jumlah pesanan.` };
    if (qty > MAX_PER_ORDER) return { error: `Maksimal ${MAX_PER_ORDER} porsi per pesanan.` };

    const order = {
      id: newId('o'), code: newCode(db.orders), foodId: f.id, foodName: f.name,
      storeId: f.storeId, storeName: storeName(f.storeId), jam: f.jam,
      price: f.price, qty, status: 'menunggu', createdAt: new Date().toISOString(), takenAt: null
    };
    setDb((d) => ({
      ...d,
      foods: d.foods.map((x) => (x.id === foodId ? { ...x, stock: x.stock - qty } : x)),
      orders: [order, ...d.orders]
    }));
    notify('Pesanan dibuat');
    return { order };
  }

  function saveFood(id, data) {
    if (id) {
      setDb((d) => ({ ...d, foods: d.foods.map((x) => (x.id === id ? { ...x, ...data } : x)) }));
      notify('Perubahan disimpan');
    } else {
      setDb((d) => ({ ...d, foods: [...d.foods, { id: newId('f'), storeId: MITRA_STORE, ...data }] }));
      notify('Makanan ditambahkan');
    }
  }

  function deleteFood(id) {
    const f = db.foods.find((x) => x.id === id);
    if (!f || !window.confirm(`Hapus ${f.name}? Pesanan yang sudah ada tetap tersimpan.`)) return false;
    setDb((d) => ({ ...d, foods: d.foods.filter((x) => x.id !== id) }));
    notify('Makanan dihapus');
    return true;
  }

  function markTaken(id) {
    setDb((d) => ({
      ...d,
      orders: d.orders.map((o) => (o.id === id && o.status === 'menunggu'
        ? { ...o, status: 'diambil', takenAt: new Date().toISOString() } : o))
    }));
    notify('Sudah diambil');
  }

  function reset() {
    if (!window.confirm('Kembalikan semua data ke data contoh? Pesanan dan perubahan kamu akan hilang.')) return;
    setDb(seed());
    notify('Data contoh dikembalikan');
  }

  const waiting = db.orders.filter((o) => o.status === 'menunggu').length;

  return (
    <div className="shell">
      <header className="top">
        <div className="brand">
          <p className="logo">SisaBaik</p>
          <p className="tagline">Roti, donat, dan sushi sisa hari ini dari toko sekitar.</p>
        </div>

        <nav className="tabs" aria-label="Menu">
          {TABS[ui.role].map(([id, label]) => (
            <button key={id} type="button" aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
              {label}
              {id === 'pesanan' && waiting > 0 && <span className="tab-count num">{waiting}</span>}
            </button>
          ))}
        </nav>

        <div className="role" role="group" aria-label="Ganti peran">
          <button type="button" aria-pressed={ui.role === 'pembeli'} onClick={() => setUi((u) => ({ ...u, role: 'pembeli' }))}>
            Pembeli
          </button>
          <button type="button" aria-pressed={ui.role === 'mitra'} onClick={() => setUi((u) => ({ ...u, role: 'mitra' }))}>
            Mitra <span className="role-sub">Toko Roti Melati</span>
          </button>
        </div>
      </header>

      <main key={ui.role + tab}>
        {ui.role === 'pembeli' && tab === 'makanan' && (
          <Browse db={db} storeName={storeName} onOrder={placeOrder} onSeeOrders={() => setTab('pesanan')} />
        )}
        {ui.role === 'pembeli' && tab === 'pesanan' && <MyOrders db={db} onBrowse={() => setTab('makanan')} />}
        {ui.role === 'mitra' && tab === 'kelola' && <Manage db={db} onSave={saveFood} onDelete={deleteFood} />}
        {ui.role === 'mitra' && tab === 'kode' && <MatchCode db={db} onMark={markTaken} />}
      </main>

      <footer className="foot">
        <p>Semua data tersimpan di browser ini.</p>
        <button type="button" className="btn-link" onClick={reset}>Reset data contoh</button>
      </footer>

      <Toast toast={toast} />
    </div>
  );
}
