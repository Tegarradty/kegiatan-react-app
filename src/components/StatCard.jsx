// Komponen reusable: kartu angka statistik (dipakai 3 kali dengan props berbeda)
function StatCard({ label, nilai, warna = 'biru' }) {
  return (
    <div className={`stat stat-${warna}`}>
      <span className="stat-nilai">{nilai}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default StatCard
