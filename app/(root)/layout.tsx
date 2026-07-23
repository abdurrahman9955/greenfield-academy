import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";
import { Providers } from '../context/providers';
import { ThemeProvider } from '../context/ThemeContext'; 
import { ThemeProviderDownload } from '../context/ThemeContextDownload';

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"],});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"],});

export const metadata: Metadata = { title: "InfoBeatLive Schools Platforms",
  description: `InfoBeatLive Schools Platforms is a premium software development agency building professional portals
  for high/secondary schools and beyond across africa.`,};


export default function RootLayout({ children,}: Readonly<{ children: React.ReactNode;}>) {
  return (
    <html lang="en">
       <head>
       </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
        <ThemeProvider>
          <ThemeProviderDownload>
           <Providers>
              <AppProvider>
                {children}
              </AppProvider>
            </Providers>
          </ThemeProviderDownload>
        </ThemeProvider>
      </body>
    </html>
  );
}
