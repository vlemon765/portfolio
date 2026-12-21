import Link from "next/link";

export default function Navbar() {
    return (
        <header className="site-header">
            <nav>
                <Link href="/">Home</Link>
                <Link href="/AboutMe">About Me</Link>
                <Link href="/Projects">Projects</Link>
                <Link href="/ContactPage">Contact Me</Link>
            </nav>
        </header>
    );
}