'use client';
import "./Navbar.css";

type NavItem = {
  label: string;
  href: string;
}

type NavbarProps = {
  items: NavItem[];
}

export default function Navbar({ items }: NavbarProps) {
  return (
    <nav className="navbar">
      {items.map((item, index) => (
        <a key={index} href={item.href} className="navbar-link">
          {item.label}
        </a>
      ))}
    </nav>
  );
}