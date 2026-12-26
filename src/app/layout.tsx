import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import { siteConfig } from "@/config/site";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/common/back-to-top";
import { WhatsAppButton } from "@/components/common/whatsapp-button";
import { ToastContainer } from "react-toastify";
const headingFont = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700"] });
const bodyFont = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
export const metadata: Metadata = { title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` }, description: siteConfig.description };
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}><body className="flex min-h-full flex-col"><AnnouncementBar/><Suspense fallback={<div className="h-20 border-b bg-background"/>}><Header/></Suspense><main className="flex-1">{children}</main><Footer/><WhatsAppButton/><BackToTop/><ToastContainer position="top-right" autoClose={4500} newestOnTop closeOnClick pauseOnHover draggable theme="light" /></body></html> }

