function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="brand">
        Resume<span>Foundry</span>
      </a>

      <div className="nav-links">
        <a href="#templates">Templates</a>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>

        <button className="nav-button">
          Build Resume
        </button>
      </div>
    </nav>
  )
}

export default Navbar