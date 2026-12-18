
import type { Metadata } from "next";
import "./globals.css";
import Layout from "../components/layout";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export const metadata: Metadata = {
    title: "My Portfolio",
    description: "My personal developer portfolio",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                <Layout>{children}</Layout>
                <Footer />
            </body>
        </html>
    );
}
