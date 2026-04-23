import { Link } from "react-router"

function Navbar() {
  return (
    <nav>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/settings">Settings</Link>
    </nav>
  )
}

export default Navbar