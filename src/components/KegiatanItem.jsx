import { useState } from 'react'
import Button from './Button'

function formatTanggal(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  })
}

// Komponen satu kegiatan: data & aksi dari props, detail tampil/sembunyi dengan state lokal
function KegiatanItem({ kegiatan, onToggle, onHapus }) {
  const [bukaDetail, setBukaDetail] = useState(false)

  return (
    <li className={`item ${kegiatan.selesai ? 'item-selesai' : ''}`}>
      <div className="item-atas">
        <input
          type="checkbox"
          checked={kegiatan.selesai}
          onChange={() => onToggle(kegiatan.id)}
          aria-label="Ubah status"
        />
        <div className="item-info">
          <p className="item-nama">{kegiatan.nama}</p>
          <p className="item-meta">
            {formatTanggal(kegiatan.tanggal)} · <span className="kategori">{kegiatan.kategori}</span>
          </p>
        </div>
        <span className={`status ${kegiatan.selesai ? 'status-selesai' : 'status-belum'}`}>
          {kegiatan.selesai ? 'Selesai' : 'Belum'}
        </span>
      </div>

      {bukaDetail && (
        <p className="item-detail">{kegiatan.keterangan || 'Tidak ada keterangan.'}</p>
      )}

      <div className="item-aksi">
        <Button variant="ghost" small onClick={() => setBukaDetail(!bukaDetail)}>
          {bukaDetail ? 'Tutup' : 'Detail'}
        </Button>
        <Button variant="danger" small onClick={() => onHapus(kegiatan.id)}>
          Hapus
        </Button>
      </div>
    </li>
  )
}

export default KegiatanItem
