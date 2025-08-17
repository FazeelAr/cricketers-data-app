import React from "react";
import { Link } from "react-router-dom";

function Header() {
    return (
        <nav className="bg-blue-600 p-4 shadow-md">
            <ul className="flex space-x-8 justify-center">
                <li>
                    <Link to="/" className="text-white font-semibold hover:text-blue-200 transition">Get</Link>
                </li>
                <li>
                    <Link to="/post" className="text-white font-semibold hover:text-blue-200 transition">Post</Link>
                </li>
                <li>
                    <Link to="/put" className="text-white font-semibold hover:text-blue-200 transition">Put</Link>
                </li>
                <li>
                    <Link to="/delete" className="text-white font-semibold hover:text-blue-200 transition">Delete</Link>
                </li>
            </ul>
        </nav>
    );
}

export default Header;