import type { Metadata } from "next";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getCurrentUser } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpaceTrack — Space Mission Control",
  description:
    "Track space missions, astronauts, satellites, and live telemetry with Next.js App Router, Streaming, Parallel Routes, SQLite, and Auth.",
};

async function AuthNavbar() {
  const user = await getCurrentUser();
  return <Navbar user={user} />;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Suspense
          fallback={
            <header className="h-[61px] border-b border-cyan-500/15 bg-[#060d1b]" />
          }
        >
          <AuthNavbar />
        </Suspense>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
