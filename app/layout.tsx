/**
 * Components used in the layout (wrapper around every page).
 */
import { MainMenu, MainMenuLink } from "./components/MainMenu";

/**
 * Style used throughout the app.
 */
import "./globals.css";

/**
 * Information that appears in the browser.
 */
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Kane Demo",
    description: ""
};

/**
 * Fonts to use throughout the app.
 *
 * Change both references to "DM_Serif_Text" to any font from fonts.google.com
 */
import { DM_Serif_Text } from "next/font/google";
const bodyFont = DM_Serif_Text({
    variable: "--font-body",
    subsets: ["latin"],
    weight: ["400"]
});

/**
 * Design for the layout of the app (wrapper around every page).
 */
export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${bodyFont.variable} ${bodyFont.className} antialiased h-dvh bg-[url(/images/background.jpg)] bg-cover bg-center flex bg-fixed`}
                suppressHydrationWarning
            >
                <div className="container min-h-dvh h-min flex-col mx-auto bg-white flex shadow-2xl shadow-black">
                    <header className="w-full sticky top-0 bg-white z-50">
                        <MainMenu>
                            <MainMenuLink path="/">Home</MainMenuLink>
                            <MainMenuLink path="/search">Search</MainMenuLink>
                            <MainMenuLink path="/connections">
                                Connections
                            </MainMenuLink>
                            <MainMenuLink path="/riddle">Riddle</MainMenuLink>
                        </MainMenu>
                    </header>
                    <main className="px-20 pb-20 flex-1 grid place-content-center grid-cols-1 grid-rows-1">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
