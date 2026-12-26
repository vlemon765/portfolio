import Link from "next/link";

export default function Navbar() {
    return (
        <header className="site-header">
            <nav>
                <Link href="/" prefetch={false}>Home</Link>
                <Link href="/AboutMe" prefetch={false}>About Me</Link>
                <Link href="/Projects" prefetch={false}>Projects</Link>
                <Link href="/ContactPage" prefetch={false}>Contact Me</Link>
            </nav>
        </header>
    );
}