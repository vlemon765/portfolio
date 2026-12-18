import "../app/globals.css"
import Footer from "./footer";
import Navbar from "./navbar";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="site-container">
            <Navbar />

            <main>
                {children}
            </main>

            <Footer />
        </div>
    )
}