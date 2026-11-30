# Daftar Kegiatan Mahasiswa (React + Vite)

Tugas Pengembangan Aplikasi Web: Component-Based UI Development dengan React.

- **Nama:** Tegar Raditya Islamifasha
- **NIM:** 1247050076
- **Demo:** https://pawpaw.click/react/

## Fitur interaktif
1. Menambah kegiatan baru (form)
2. Menghapus kegiatan
3. Mengubah status Belum / Selesai (checkbox)
4. Mencari kegiatan dan memfilter berdasarkan status/kategori
5. Menampilkan/menyembunyikan info profil dan detail kegiatan

## Komponen (`src/components/`)
| Komponen | Fungsi | Props | State |
|---|---|---|---|
| `Navbar` | Navigasi atas | `menu` | – |
| `ProfilCard` | Nama, NIM, info mahasiswa | `nama`, `nim`, `prodi`, `kampus` | `tampilDetail` |
| `StatCard` | Kartu statistik (reusable, dipakai 3×) | `label`, `nilai`, `warna` | – |
| `KegiatanForm` | Form tambah kegiatan | `kategoriList`, `onTambah` | `form`, `pesan` |
| `FilterBar` | Pencarian & filter | `keyword`, `onKeywordChange`, `filterAktif`, `onFilterChange`, `pilihanFilter` | – |
| `KegiatanList` | Menampilkan array dengan `map()` + `key` | `daftar`, `onToggle`, `onHapus` | – |
| `KegiatanItem` | Satu baris kegiatan | `kegiatan`, `onToggle`, `onHapus` | `bukaDetail` |
| `Button` | Tombol reusable (primary/ghost/danger/chip) | `children`, `onClick`, `variant`, `small`, `active`, `type` | – |
| `Footer` | Footer | `nama`, `nim` | – |

`App.jsx` menyimpan state utama `daftarKegiatan`, `keyword`, dan `filterAktif`, lalu mengirimkannya ke komponen anak lewat props.

## Konsep React yang dipakai
- **Components**: tampilan dipecah menjadi 9 komponen di file terpisah.
- **Props**: data dan fungsi dikirim dari parent ke child, misalnya `App` → `KegiatanList` → `KegiatanItem`.
- **State (`useState`)**: daftar kegiatan, kata kunci, filter, isi form, dan tampil/sembunyi detail.
- **Event handling**: `onClick`, `onChange`, dan `onSubmit`.
- **Conditional rendering**: detail profil/kegiatan, pesan error form, dan pesan saat daftar kosong.
- **List rendering**: `daftar.map((k) => <KegiatanItem key={k.id} ... />)`.

## Menjalankan
```bash
npm install
npm run dev      # development
npm run build    # hasil ke folder dist/
```
