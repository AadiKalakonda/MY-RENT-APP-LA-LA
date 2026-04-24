import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "RentMate — UAlbany Student Housing",
  description: "Find housing and roommates near UAlbany",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased bg-background text-foreground`}>
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/home" className="text-xl font-bold tracking-tight text-slate-900">
              Rent<span className="text-blue-600">Mate</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link href="/listings" className="hover:text-slate-900 transition-colors">Listings</Link>
              <Link href="/roommates" className="hover:text-slate-900 transition-colors">Roommates</Link>
              <Link href="/matches" className="hover:text-slate-900 transition-colors">Matches</Link>
              <Link href="/messages" className="hover:text-slate-900 transition-colors">Messages</Link>
              <Link href="/profile" className="hover:text-slate-900 transition-colors">Profile</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
