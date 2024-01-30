import Link from 'next/link';
import "./navbar.css";

export default function NavBar(){
    const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About Me' },
    { path: '/contact', label: 'Contact' }
    ];
    
    return (
        <div className="nav-bar">
            <div className = 'nav-buttons'>

                {navLinks.map((link, index) => (
                <Link key={index} href={link.path}>
                    <button>{link.label}</button>
                </Link>
                ))}

            </div>
        </div>
    )
}

