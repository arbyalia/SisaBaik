import { useMemo, useState } from 'react';
import { MAX_PER_ORDER, clock, jam, rupiah } from './data.js';
import { NormalPrice, PhotoSticker, Stock } from './ui.jsx';

/* ================= F2 + F3: lihat, cari, pesan ================= */

export function Browse({ db, storeName, onOrder, onSeeOrders }) {
  const [query, setQuery] = useState('');
  const [store, setStore] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const [ticketId, setTicketId] = useState(null);

  const foods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.foods
      .filter((f) => f.stock > 0)
      .filter((f) => store === 'all' || f.storeId === store)
      .filter((f) => !q || f.name.toLowerCase().includes(q) || storeName(f.storeId).toLowerCase().includes(q))
      .sort((a, b) => a.jam.localeCompare(b.jam) || a.name.localeCompare(b.name));
  }, [db, query, store]); // eslint-disable-line react-hooks/exhaustive-deps

  const groups = useMemo(() => {
    const m = new Map();
    foods.forEach((f) => { if (!m.has(f.jam)) m.set(f.jam, []); m.get(f.jam).push(f); });
    return [...m];
  }, [foods]);

  const selected = db.foods.find((f) => f.id === selectedId && f.stock > 0);
  const ticket = db.orders.find((o) => o.id === ticketId);
  const anyStock = db.foods.some((f) => f.stock > 0);

  function select(id) {
    setTicketId(null);
    setSelectedId((cur) => (cur === id ? null : id));
  }

  return (
    <div className="workspace">
      <section className="main" aria-label="Daftar makanan">
        <div className="toolbar">
          <label className="search">
            <span className="sr-only">Cari makanan atau toko</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari croissant, donat, sushi, atau nama toko" autoComplete="off" />
          </label>
          <div className="filter" role="group" aria-label="Pilih toko">
            <button type="button" aria-pressed={store === 'all'} onClick={() => setStore('all')}>Semua toko</button>
            {db.stores.map((s) => (
              <button key={s.id} type="button" aria-pressed={store === s.id} onClick={() => setStore(s.id)}>{s.name}</button>
            ))}
          </div>
        </div>

        {groups.length === 0 && (
          <div className="empty">
            {!anyStock ? (
              <><p>Belum ada makanan yang bisa diambil sekarang.</p><p className="muted">Coba cek lagi menjelang jam tutup toko.</p></>
            ) : (
              <>
                <p>Tidak ada makanan yang cocok dengan pencarian ini.</p>
                <p><button type="button" className="btn-link" onClick={() => { setQuery(''); setStore('all'); }}>Tampilkan semua makanan</button></p>
              </>
            )}
          </div>
        )}

        {groups.map(([time, items]) => (
          <section key={time} aria-labelledby={`g-${time}`}>
            <h2 className="group-title" id={`g-${time}`}>
              Ambil sebelum {jam(time)} <span className="group-count">{items.length} makanan</span>
            </h2>
            <ul className="rows">
              {items.map((f) => (
                <li key={f.id} className="row">
                  <button type="button" className="row-grid row-button" aria-pressed={selectedId === f.id && !ticket}
                    onClick={() => select(f.id)}>
                    <PhotoSticker food={f} />
                    <span className="info">
                      <span className="name">{f.name}</span>
                      <span className="store">{storeName(f.storeId)}</span>
                    </span>
                    <span className="col-price"><NormalPrice value={f.normal} /></span>
                    <span className="col-stock"><Stock stock={f.stock} /></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <aside className="side" aria-label="Pesan">
        {ticket ? (
          <Ticket order={ticket} onSeeOrders={onSeeOrders} onClose={() => setTicketId(null)} />
        ) : selected ? (
          <OrderPanel key={selected.id} food={selected} storeName={storeName(selected.storeId)}
            onCancel={() => setSelectedId(null)}
            onOrder={(qty) => {
              const res = onOrder(selected.id, qty);
              if (res.order) { setTicketId(res.order.id); setSelectedId(null); }
              return res;
            }} />
        ) : (
          <Placeholder orders={db.orders} onSeeOrders={onSeeOrders} />
        )}
      </aside>
    </div>
  );
}

function OrderPanel({ food, storeName, onOrder, onCancel }) {
  const limit = Math.min(food.stock, MAX_PER_ORDER);
  const [qty, setQty] = useState('1');
  const [error, setError] = useState('');
  const n = Number(qty);
  const total = Number.isInteger(n) && n > 0 ? food.price * n : 0;

  function change(v) { setQty(String(v)); setError(''); }

  function submit(e) {
    e.preventDefault();
    const res = onOrder(Number(qty));
    if (res.error) setError(res.error);
  }

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <PhotoSticker food={food} size="lg" />
      <h2 className="panel-title">{food.name}</h2>
      <p className="store">{storeName}, ambil sebelum {jam(food.jam)}</p>
      <p className="panel-meta"><NormalPrice value={food.normal} /> <Stock stock={food.stock} /></p>

      <div className="qty">
        <label htmlFor="qty">Jumlah</label>
        <div className="stepper">
          <button type="button" aria-label="Kurangi" onClick={() => change(Math.max((parseInt(qty, 10) || 0) - 1, 1))}>−</button>
          <input id="qty" type="number" inputMode="numeric" min="1" max={limit} value={qty}
            onChange={(e) => change(e.target.value)} />
          <button type="button" aria-label="Tambah" onClick={() => change(Math.min((parseInt(qty, 10) || 0) + 1, limit))}>+</button>
        </div>
        <span className="qty-hint">Maksimal {limit} porsi</span>
      </div>

      <p className="total">Total <span className="num">{rupiah(total)}</span></p>
      {error && <p className="err" role="alert">{error}</p>}

      <div className="panel-actions">
        <button type="submit" className="btn primary wide">Pesan</button>
        <button type="button" className="btn-link" onClick={onCancel}>Batal</button>
      </div>
      <p className="fine">Bayar di tempat saat mengambil.</p>
    </form>
  );
}

function Ticket({ order, onSeeOrders, onClose }) {
  return (
    <section className="panel ticket" aria-labelledby="ticket-label">
      <p className="ticket-label" id="ticket-label">Pesanan dibuat. Ini kode ambil kamu:</p>
      <p className="code num code-pop">{order.code}</p>
      <p className="ticket-note">
        {order.qty}× {order.foodName}, total {rupiah(order.price * order.qty)}. Tunjukkan kode ini di {order.storeName} sebelum {jam(order.jam)}, lalu bayar di tempat.
      </p>
      <div className="panel-actions">
        <button type="button" className="btn primary wide" onClick={onSeeOrders}>Lihat pesanan saya</button>
        <button type="button" className="btn-link" onClick={onClose}>Pesan makanan lain</button>
      </div>
    </section>
  );
}

function Placeholder({ orders, onSeeOrders }) {
  const waiting = orders.filter((o) => o.status === 'menunggu');
  return (
    <div className="panel quiet">
      <h2 className="panel-title">Pilih makanan di daftar</h2>
      <p className="muted">Jumlah, total harga, dan tombol Pesan muncul di sini.</p>
      {waiting.length > 0 && (
        <>
          <h3 className="side-sub">Menunggu kamu ambil</h3>
          <ul className="mini">
            {waiting.map((o) => (
              <li key={o.id}>
                <span>
                  <span className="mini-name">{o.qty}× {o.foodName}</span>
                  <span className="mini-sub">{o.storeName}, sebelum {jam(o.jam)}</span>
                </span>
                <span className="num mini-code">{o.code}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="btn-link" onClick={onSeeOrders}>Lihat semua pesanan</button>
        </>
      )}
    </div>
  );
}

/* ================= F4: pesanan saya ================= */

export function MyOrders({ db, onBrowse }) {
  const sorted = [...db.orders].sort((a, b) =>
    (a.status === b.status ? 0 : a.status === 'menunggu' ? -1 : 1) || b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="workspace">
      <section className="main" aria-labelledby="orders-title">
        <h2 className="group-title" id="orders-title">Pesanan saya</h2>
        {sorted.length === 0 ? (
          <div className="empty">
            <p>Kamu belum memesan apa pun.</p>
            <p><button type="button" className="btn" onClick={onBrowse}>Lihat makanan</button></p>
          </div>
        ) : (
          <ul className="rows">
            {sorted.map((o) => {
              const done = o.status === 'diambil';
              return (
                <li key={o.id} className={`row order-row${done ? ' done' : ''}`}>
                  <span className="info">
                    <span className="name">{o.qty}× {o.foodName}</span>
                    <span className="store">{o.storeName}, {rupiah(o.price * o.qty)}{done ? '' : `, ambil sebelum ${jam(o.jam)}`}</span>
                  </span>
                  <span className={`status${done ? '' : ' waiting'}`}>
                    {done ? `Sudah diambil ${clock(o.takenAt)}` : 'Menunggu diambil'}
                  </span>
                  <span className="code-sm num" aria-label={`Kode ambil ${o.code}`}>{o.code}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <aside className="side">
        <div className="panel quiet">
          <h2 className="panel-title">Cara mengambil pesanan</h2>
          <ol className="steps">
            <li>Datang ke toko sebelum jam ambil.</li>
            <li>Tunjukkan kode ambil ke kasir.</li>
            <li>Bayar di tempat, lalu bawa pulang makananmu.</li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
