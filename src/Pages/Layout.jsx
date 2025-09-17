import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

export default function Layout(){
    return(
        <>
        <header>
            <nav>
                <Link to="/" className="nav-link">Home</Link>
                <div>
                <Link to="/register" className="nav-link">Register</Link>
                </div>
                <Link to="/login" className="nav-link">Login</Link>
            </nav>
        </header>

        <main>
            <Outlet/>
        </main>
        </>
    );
}