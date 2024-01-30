import Image from "next/image";
import Link from 'next/link';

export default function Home() {
  const navLinks = [
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About Me' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <main className="font-questrial">

      <div className="nav-bar">
        <div className = "nav-buttons">
          
          {navLinks.map((link, index) => (
            <Link key={index} href={link.path}>
              <button>{link.label}</button>
            </Link>
          ))}
        </div>
      </div>
      <p>
        Get started by editing ur mum. Welcome!
      </p>
      

      

    </main>
  );
}
