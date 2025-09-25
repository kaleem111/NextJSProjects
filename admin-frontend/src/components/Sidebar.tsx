import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <nav className="space-y-2">
        <Link to="/" className="block px-2 py-1 rounded hover:bg-gray-200">Home</Link>
        <Link to="/login" className="block px-2 py-1 rounded hover:bg-gray-200">Login</Link>
        <Link to="/about" className="block px-2 py-1 rounded hover:bg-gray-200">About</Link>
        <Link to="/blog" className="block px-2 py-1 rounded hover:bg-gray-200">Blog</Link>
        <Link to="/profile" className="block px-2 py-1 rounded hover:bg-gray-200">My Profile</Link>
        <Link to="/users" className="block px-2 py-1 rounded hover:bg-gray-200">Users</Link>
        <Link to="/roles" className="block px-2 py-1 rounded hover:bg-gray-200">Roles</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
