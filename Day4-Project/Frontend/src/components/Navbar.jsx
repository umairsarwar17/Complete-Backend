import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <h2>Post App</h2>

            <Link to="/">Home</Link>
            <Link to="/create-post">Create Post</Link>
        </nav>
    );
}

export default Navbar;