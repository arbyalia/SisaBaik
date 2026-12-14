import { useState } from 'react';
import { ART, Art } from './art.jsx';
import { MITRA_STORE, cleanCode, clock, formatCode, jam, rupiah } from './data.js';
import { NormalPrice, PhotoSticker, Stock } from './ui.jsx';

/* ================= F5: kelola makanan ================= */

export function Manage({ db, onSave, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const foods = db.foods
    .filter((f) => f.storeId === MITRA_STORE)
    .sort((a, b) => a.jam.localeCompare(b.jam) || a.name.localeCompare(b.name));
  const editing = foods.find((f) => f.id === editingId) || null;

  function closeForm() {
    setEditingId(null);
    setFormKey((k) => k + 1);
  }

  return (
    <div className="workspace">
      <section className="main" aria-labelledby="manage-title">
        <h2 className="group-title" id="manage-title">
          Makanan di Toko Roti Melati <span className="group-count">{foods.length} makanan</span>
        </h2>
        {foods.length === 0 ? (
          <div className="empty"><p>Belum ada makanan. Tambahkan makanan yang tersisa hari ini lewat form di samping.</p></div>
        ) : (
          <ul className="rows">
            {foods.map((f) => (
              <li key={f.id} className={`row${editingId === f.id ? ' is-editing' : ''}`}>
                <div className="row-grid row-manage">
                  <PhotoSticker food={f} />
                  <span className="info">
                    <span className="name">{f.name}</span>
                    <span className="store">Ambil sebelum {jam(f.jam)}</span>
                  </span>
                  <span className="col-price"><NormalPrice value={f.normal} /></span>
                  <span className="col-stock"><Stock stock={f.stock} /></span>
                  <span className="row-actions">
                    <button type="button" className="btn small" aria-pressed={editingId === f.id}
                      onClick={() => setEditingId(f.id)}>Ubah</button>
                    <button type="button" className="btn small danger"
                      onClick={() => { if (onDelete(f.id) && editingId === f.id) closeForm(); }}>Hapus</button>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside className="side">
        <FoodForm key={editing ? editing.id : `new-${formKey}`} food={editing}
          onCancel={editing ? closeForm : null}
          onSubmit={(data) => { onSave(editing ? editing.id : null, data); closeForm(); }} />
      </aside>
    </div>
  );
}

function FoodForm({ food, onSubmit, onCancel }) {
  const [v, setV] = useState(() => (food
    ? { name: food.name, normal: String(food.normal), price: String(food.price), stock: String(food.stock), jam: food.jam, foto: food.foto, url: food.url || '' }
    : { name: '', normal: '', price: '', stock: '', jam: '19:00', foto: 'roti', url: '' }));
  const [error, setError] = useState('');

  const set = (key) => (e) => { setV({ ...v, [key]: e.target.value }); setError(''); };

  function submit(e) {
    e.preventDefault();
    const name = v.name.trim();
    const normal = Number(v.normal);
    const price = Number(v.price);
    const stock = Number(v.stock);
    const url = v.url.trim();

    let err = '';
    if (!name) err = 'Isi nama makanan.';
    else if (!v.normal || !Number.isFinite(normal) || normal <= 0) err = 'Isi harga normal.';
    else if (!v.price || !Number.isFinite(price) || price <= 0) err = 'Isi harga diskon.';
    else if (price >= normal) err = 'Harga diskon harus lebih rendah dari harga normal.';
    else if (v.stock.trim() === '' || !Number.isInteger(stock)) err = 'Isi stok dengan angka bulat.';
    else if (stock < 0) err = 'Stok tidak bisa minus.';
    else if (!/^\d{2}:\d{2}$/.test(v.jam)) err = 'Isi jam ambil.';
    else if (url && !/^https?:\/\//i.test(url)) err = 'Link gambar harus diawali http:// atau https://.';

    if (err) { setError(err); return; }
    onSubmit({ name, normal: Math.round(normal), price: Math.round(price), stock, jam: v.jam, foto: v.foto, url });
  }

  const preview = { name: v.name, price: Number(v.price) || 0, foto: v.foto, url: /^https?:\/\//i.test(v.url.trim()) ? v.url.trim() : '' };

  return (
    <form className="panel food-form" onSubmit={submit} noValidate>
      <div className="form-head">
        <PhotoSticker food={preview} />
        <h2 className="panel-title">{food ? `Ubah ${food.name}` : 'Tambah makanan'}</h2>
      </div>

      <label className="field"><span>Nama makanan</span>
        <input type="text" maxLength={60} value={v.name} onChange={set('name')} placeholder="Misalnya: Donat isi selai" />
      </label>
      <div className="field-row">
        <label className="field"><span>Harga normal (Rp)</span>
          <input type="number" inputMode="numeric" min="0" step="500" value={v.normal} onChange={set('normal')} />
        </label>
        <label className="field"><span>Harga diskon (Rp)</span>
          <input type="number" inputMode="numeric" min="0" step="500" value={v.price} onChange={set('price')} />
        </label>
      </div>
      <div className="field-row">
        <label className="field"><span>Stok</span>
          <input type="number" inputMode="numeric" min="0" step="1" value={v.stock} onChange={set('stock')} />
        </label>
        <label className="field"><span>Ambil paling lambat</span>
          <input type="time" value={v.jam} onChange={set('jam')} />
        </label>
      </div>

      <fieldset className="field">
        <legend>Foto</legend>
        <div className="photo-pick">
          {Object.entries(ART).map(([key, a]) => (
            <label key={key} className="pick">
              <input type="radio" name="foto" value={key} checked={v.foto === key} onChange={set('foto')} />
              <span className="pick-box"><Art kind={key} />{a.label}</span>
            </label>
          ))}
        </div>
        <label className="field"><small>Atau pakai link gambar (menggantikan ilustrasi)</small>
          <input type="url" value={v.url} onChange={set('url')} placeholder="https://" />
        </label>
      </fieldset>

      {error && <p className="err" role="alert">{error}</p>}

      <div className="panel-actions">
        <button type="submit" className="btn primary">{food ? 'Simpan perubahan' : 'Tambah makanan'}</button>
        {onCancel && <button type="button" className="btn-link" onClick={onCancel}>Batal</button>}
      </div>
    </form>
  );
}

/* ================= F6: cocokkan kode ================= */

export function MatchCode({ db, onMark }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [foundId, setFoundId] = useState(null);

  const found = db.orders.find((o) => o.id === foundId);
  const waiting = db.orders.filter((o) => o.storeId === MITRA_STORE && o.status === 'menunggu');

  function submit(e) {
    e.preventDefault();
    const clean = cleanCode(code);
    const formatted = formatCode(clean);
    setCode(formatted);
    setFoundId(null);
    if (clean.length !== 6) { setError('Kode ambil terdiri dari 6 huruf dan angka, misalnya K7Q-4MZ.'); return; }
    const o = db.orders.find((x) => x.code === formatted && x.storeId === MITRA_STORE);
    if (o) { setFoundId(o.id); setError(''); }
    else setError(`Kode ${formatted} tidak ada di Toko Roti Melati. Cek lagi kodenya.`);
  }

  return (
    <div className="workspace">
      <section className="main" aria-labelledby="match-title">
        <h2 className="group-title" id="match-title">Cocokkan kode ambil</h2>
        <form className="code-form" onSubmit={submit} noValidate>
          <label htmlFor="code-in">Ketik kode yang ditunjukkan pembeli</label>
          <div className="code-input-row">
            <input id="code-in" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false"
              maxLength={7} placeholder="K7Q-4MZ" value={code}
              onChange={(e) => { setCode(formatCode(cleanCode(e.target.value))); setError(''); }} />
            <button type="submit" className="btn primary">Cari pesanan</button>
          </div>
          {error && <p className="err" role="alert">{error}</p>}
        </form>

        {found && (
          <section className="panel found" aria-live="polite">
            <p className="code num">{found.code}</p>
            <p className="panel-title">{found.qty}× {found.foodName}</p>
            <p className="muted">Total {rupiah(found.price * found.qty)}, bayar di tempat. Dipesan {clock(found.createdAt)}.</p>
            {found.status === 'diambil' ? (
              <p className="done-note">Sudah diambil {clock(found.takenAt)}.</p>
            ) : (
              <div className="panel-actions">
                <button type="button" className="btn primary" onClick={() => onMark(found.id)}>Tandai sudah diambil</button>
              </div>
            )}
          </section>
        )}
      </section>

      <aside className="side">
        <div className="panel quiet">
          <h2 className="panel-title">Menunggu diambil <span className="group-count">{waiting.length} pesanan</span></h2>
          {waiting.length === 0 ? (
            <p className="muted">Semua pesanan sudah diambil.</p>
          ) : (
            <ul className="mini">
              {waiting.map((o) => (
                <li key={o.id}>
                  <span>
                    <span className="mini-name">{o.qty}× {o.foodName}</span>
                    <span className="mini-sub">Dipesan {clock(o.createdAt)}, sebelum {jam(o.jam)}</span>
                  </span>
                  <span className="num mini-code">{o.code}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
