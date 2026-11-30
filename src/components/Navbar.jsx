// Komponen Navbar: menerima daftar menu lewat props
function Navbar({ menu }) {
  return (
    <header className="navbar">
      <nav>
        <ul>
          {menu.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
