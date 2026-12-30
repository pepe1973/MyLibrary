import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <div className="nav-kontener">
            <Link to="/">Nyitó</Link>
            <Link to="/delfin01">Delfin Könyvek (1964-1979)</Link>
            <Link to="/kozmosz">Kozmosz Fantasztikus Könyvek (1969-1987)</Link>
            <Link to="/ujgalaktika">Galaktika Fantasztikus Könyvek (2005-)</Link>
            <Link to="/metropolis">Metropolis Könyvek (2007-)</Link>
        </div>
    );
};

export default Navbar;
