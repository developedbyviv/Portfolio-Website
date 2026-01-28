import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Vivek Singh | DevOps Engineer Portfolio",
    description:
        "Professional DevOps Engineer specializing in Azure, CI/CD, Docker, Kubernetes, and Infrastructure Automation. Experienced at Wipro with strong Linux and cloud fundamentals.",
    keywords: [
        "DevOps Engineer",
        "Azure",
        "CI/CD",
        "Docker",
        "Kubernetes",
        "Linux",
        "Infrastructure Automation",
        "GitHub Actions",
        "Jenkins",
        "Wipro",
    ],
    authors: [{ name: "Vivek Singh" }],
    creator: "Vivek Singh",
    openGraph: {
        type: "website",
        locale: "en_IN",
        title: "Vivek Singh | DevOps Engineer Portfolio",
        description:
            "Professional DevOps Engineer specializing in Azure, CI/CD, Docker, Kubernetes, and Infrastructure Automation.",
        siteName: "Vivek Singh Portfolio",
    },
    twitter: {
        card: "summary_large_image",
        title: "Vivek Singh | DevOps Engineer Portfolio",
        description:
            "Professional DevOps Engineer specializing in Azure, CI/CD, Docker, Kubernetes, and Infrastructure Automation.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}
            >
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
