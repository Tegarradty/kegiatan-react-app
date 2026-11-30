import { useState } from 'react'
import Button from './Button'

const formKosong = { nama: '', tanggal: '', kategori: 'Kuliah', keterangan: '' }

// Komponen form: state untuk input, kirim data ke parent lewat props onTambah
function KegiatanForm({ kategoriList, onTambah }) {
  const [form, setForm] = useState(formKosong)
  const [pesan, setPesan] = useState('')

  // Event handling: perubahan input
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Event handling: submit form
  function handleSubmit(e) {
    e.preventDefault()
    if (form.nama.trim() === '' || form.tanggal === '') {
      setPesan('Nama kegiatan dan tanggal wajib diisi.')
      return
    }
    onTambah({ ...form, nama: form.nama.trim(), keterangan: form.keterangan.trim() })
    setForm(formKosong)
    setPesan('')
  }

  return (
    <section id="tambah" className="card">
      <h2>Tambah Kegiatan</h2>
      <form onSubmit={handleSubmit} className="form">
        <label className="full">
          Nama kegiatan
          <input name="nama" value={form.nama} onChange={handleChange} placeholder="mis. Rapat himpunan" maxLength={80} />
        </label>
        <label>
          Tanggal
          <input type="date" name="tanggal" value={form.tanggal} onChange={handleChange} />
        </label>
        <label>
          Kategori
          <select name="kategori" value={form.kategori} onChange={handleChange}>
            {kategoriList.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Keterangan (opsional)
          <input name="keterangan" value={form.keterangan} onChange={handleChange} placeholder="Catatan singkat" maxLength={150} />
        </label>

        {pesan && <p className="pesan-error full">{pesan}</p>}

        <div className="full">
          <Button type="submit">+ Tambah</Button>
        </div>
      </form>
    </section>
  )
}

export default KegiatanForm
