import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import ProfilCard from './components/ProfilCard'
import StatCard from './components/StatCard'
import KegiatanForm from './components/KegiatanForm'
import FilterBar from './components/FilterBar'
import KegiatanList from './components/KegiatanList'
import Footer from './components/Footer'
import { kegiatanAwal, kategoriList } from './data/kegiatanAwal'

const MAHASISWA = {
  nama: 'Tegar Raditya Islamifasha',
  nim: '1247050076',
  prodi: 'Teknik Informatika',
  kampus: 'UIN Sunan Gunung Djati Bandung',
}

const MENU = [
  { label: '← pawpaw.click', href: '../' },
  { label: 'Profil', href: '#profil' },
  { label: 'Tambah', href: '#tambah' },
  { label: 'Daftar Kegiatan', href: '#daftar' },
]

const PILIHAN_FILTER = ['Semua', 'Belum', 'Selesai', ...kategoriList]
const STORAGE_KEY = 'kegiatan-react-tgr'

function ambilDataAwal() {
  try {
    const simpan = localStorage.getItem(STORAGE_KEY)
    return simpan ? JSON.parse(simpan) : kegiatanAwal
  } catch {
    return kegiatanAwal
  }
}

function App() {
  // State utama aplikasi
  const [daftarKegiatan, setDaftarKegiatan] = useState(ambilDataAwal)
  const [keyword, setKeyword] = useState('')
  const [filterAktif, setFilterAktif] = useState('Semua')

  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarKegiatan))
    } catch {
      /* abaikan jika storage tidak tersedia */
    }
  }, [daftarKegiatan])

  // Fitur 1: menambah data
  function tambahKegiatan(data) {
    const idBaru = daftarKegiatan.reduce((max, k) => Math.max(max, k.id), 0) + 1
    setDaftarKegiatan([...daftarKegiatan, { ...data, id: idBaru, selesai: false }])
  }

  // Fitur 2: menghapus data
  function hapusKegiatan(id) {
    setDaftarKegiatan(daftarKegiatan.filter((k) => k.id !== id))
  }

  // Fitur 3: mengubah status data
  function toggleStatus(id) {
    setDaftarKegiatan(daftarKegiatan.map((k) => (k.id === id ? { ...k, selesai: !k.selesai } : k)))
  }

  // Fitur 4: mencari & memfilter data
  const daftarTampil = daftarKegiatan
    .filter((k) => {
      if (filterAktif === 'Semua') return true
      if (filterAktif === 'Belum') return !k.selesai
      if (filterAktif === 'Selesai') return k.selesai
      return k.kategori === filterAktif
    })
    .filter((k) => k.nama.toLowerCase().includes(keyword.toLowerCase()))
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))

  const jumlahSelesai = daftarKegiatan.filter((k) => k.selesai).length

  return (
    <>
      <Navbar menu={MENU} />

      <main className="container">
        <h1>Daftar Kegiatan Mahasiswa</h1>

        <ProfilCard {...MAHASISWA} />

        <div className="stats">
          <StatCard label="Total Kegiatan" nilai={daftarKegiatan.length} warna="biru" />
          <StatCard label="Belum Selesai" nilai={daftarKegiatan.length - jumlahSelesai} warna="oranye" />
          <StatCard label="Selesai" nilai={jumlahSelesai} warna="hijau" />
        </div>

        <KegiatanForm kategoriList={kategoriList} onTambah={tambahKegiatan} />

        <section id="daftar" className="card">
          <h2>Daftar Kegiatan</h2>
          <FilterBar
            keyword={keyword}
            onKeywordChange={setKeyword}
            filterAktif={filterAktif}
            onFilterChange={setFilterAktif}
            pilihanFilter={PILIHAN_FILTER}
          />
          <KegiatanList daftar={daftarTampil} onToggle={toggleStatus} onHapus={hapusKegiatan} />
        </section>
      </main>

      <Footer nama={MAHASISWA.nama} nim={MAHASISWA.nim} />
    </>
  )
}

export default App
