
import type { Metadata } from "next";
import "./globals.css";
import Layout from "../components/layout";

export const metadata: Metadata = {
    title: "My Portfolio",
    description: "My personal developer portfolio",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
            <body>
                <Layout>{children}</Layout>
            </body>
        </html>
    );
}
