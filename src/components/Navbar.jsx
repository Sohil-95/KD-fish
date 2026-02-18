import { Link } from "react-router"


const Navbar = () => {
  return (
    <>
    <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
            <Link to="/" className="btn btn-ghost normal-case text-xl">KD Fish Farming</Link>
        </div>
        <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
            <li><a href="https://wa.me/917862045218?text=Hello%20I%20want%20to%20inquire">What's App</a></li>
            <li>
                <details>
                <summary>Home</summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                    <li><Link to="/product">Product</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
                </details>
            </li>
            </ul>
        </div>
        </div>
    </>
  )
}

export default Navbar