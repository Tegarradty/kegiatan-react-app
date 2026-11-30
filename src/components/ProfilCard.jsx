import { useState } from 'react'
import Button from './Button'

// Komponen profil mahasiswa: data dari props, tampil/sembunyi info dengan state
function ProfilCard({ nama, nim, prodi, kampus }) {
  const [tampilDetail, setTampilDetail] = useState(false)

  return (
    <section id="profil" className="card profil">
      <div className="profil-head">
        <div className="avatar">{nama.charAt(0)}</div>
        <div>
          <h2 className="profil-nama">{nama}</h2>
          <p className="profil-nim">NIM: {nim}</p>
        </div>
      </div>

      {/* Conditional rendering */}
      {tampilDetail && (
        <ul className="profil-detail">
          <li><strong>Program Studi:</strong> {prodi}</li>
          <li><strong>Kampus:</strong> {kampus}</li>
          <li><strong>Mata Kuliah:</strong> Pengembangan Aplikasi Web</li>
        </ul>
      )}

      <Button variant="ghost" small onClick={() => setTampilDetail(!tampilDetail)}>
        {tampilDetail ? 'Sembunyikan Info' : 'Tampilkan Info'}
      </Button>
    </section>
  )
}

export default ProfilCard
