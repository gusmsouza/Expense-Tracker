import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ExpensesProvider } from "@/context/ExpensesContext";
import { ToastProvider } from "@/context/ToastContext";
import { Nav } from "@/components/Nav";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "ExpenseTracker — Personal Finance Manager",
  description: "Track expenses, analyze spending patterns, and manage your personal finances.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-50 antialiased`}
      >
        <ToastProvider>
          <ExpensesProvider>
            <Nav />
            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
          </ExpensesProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
