// Komponen reusable: tombol dengan beberapa variasi tampilan
function Button({ children, onClick, variant = 'primary', type = 'button', active = false, small = false }) {
  const kelas = ['btn', `btn-${variant}`, small ? 'btn-small' : '', active ? 'active' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={kelas} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
