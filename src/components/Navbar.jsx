import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Girls Night</h2>

            <div>
                <Link to="/">Home</Link>
                <Link to="/sobre">Sobre</Link>
                <Link to="/dicas">Dicas</Link>
                <Link to="/contato">Contato</Link>
                <Link to="/playlist">Playlist</Link>
            </div>
        </nav>
    );
}

export default Navbar;
