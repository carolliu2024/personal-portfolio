import Link from 'next/link';
import "./navbar.css";
import { DarkElement } from '../DarkMode/darkComponents';

export default function NavBar(){

    const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About Me' },
    { path: '/contact', label: 'Contact' }
    ];
    
    
    return (
        
        <DarkElement tag = "div" className = "nav-bar">
            <DarkElement tag = "div" className = "nav-buttons">
                {navLinks.map((link, index) => (
                <Link key={index} href={link.path}>
                    <button>{link.label}</button>
                </Link>
                ))}


            </DarkElement>
        </DarkElement>
    )
}

