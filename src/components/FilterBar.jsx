import Button from './Button'

// Komponen pencarian & filter: nilai dan handler datang dari parent lewat props
function FilterBar({ keyword, onKeywordChange, filterAktif, onFilterChange, pilihanFilter }) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        className="input-cari"
        placeholder="Cari kegiatan..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <div className="filter-tombol">
        {pilihanFilter.map((f) => (
          <Button key={f} variant="chip" small active={filterAktif === f} onClick={() => onFilterChange(f)}>
            {f}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default FilterBar
