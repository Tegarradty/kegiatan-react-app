import KegiatanItem from './KegiatanItem'

// Komponen daftar: list rendering dengan map() dan key
function KegiatanList({ daftar, onToggle, onHapus }) {
  // Conditional rendering saat data kosong
  if (daftar.length === 0) {
    return <p className="kosong">Tidak ada kegiatan yang cocok.</p>
  }

  return (
    <ul className="list">
      {daftar.map((k) => (
        <KegiatanItem key={k.id} kegiatan={k} onToggle={onToggle} onHapus={onHapus} />
      ))}
    </ul>
  )
}

export default KegiatanList
