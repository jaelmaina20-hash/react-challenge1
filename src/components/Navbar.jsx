import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div>
            <nav>
                <NavLink to="/film" className={({isActive}) => `${isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-500"}`}>Film</NavLink>
                
            </nav>
        </div>
    )
}
export default Navbar