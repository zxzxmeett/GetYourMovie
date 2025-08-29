import {Link} from 'react-router-dom';
import '../css/NavBar.css';

function NavBar() {
    return <div className="navbar">
        <div className="navbar-brand">
            <link to="/"/>GetYourMovie<link/>
        </div>
        <div className="navbar-links">
            <Link to="/" className='nav-link'>Home</Link>
            <Link to="/Favorites" className='nav-link'>Favorites</Link>
        </div>
    </div>
}

export default NavBar;