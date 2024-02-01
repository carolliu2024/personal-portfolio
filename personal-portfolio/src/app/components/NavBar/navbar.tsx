import Link from 'next/link';
import "./navbar.css";
// import { DarkDiv } from '../DarkMode/darkComponents';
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
        // style={{backgroundColor: colors.div, color: colors.text}}
        <DarkElement tag = "div" className = "nav-bar">
            <DarkElement tag = "div" className = "nav-buttons">
                {navLinks.map((link, index) => (
                <Link key={index} href={link.path}>
                    <button>{link.label}</button>
                </Link>
                ))}


            </DarkElement>
            {/* <div className = 'nav-buttons' style={{color: colors.text}}>  */}

                

            {/* </div> */}
        </DarkElement>
        // <div className="nav-bar" style={{backgroundColor: colors.div, color: colors.text}}>
            
            
        // </div>
    )
}

