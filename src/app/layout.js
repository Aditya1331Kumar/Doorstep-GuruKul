import "./globals.css"; 
import AuthProvider from "../components/AuthProvider"; // Enables your Google login session

export const metadata = {
  title: "Doorstep Gurukul | Premium Home Tutoring Marketplace",
  description: "Find verified local educators and schedule interactive demo classes directly.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <body className="antialiased bg-black text-slate-100 min-h-screen selection:bg-amber-500 selection:text-black">
        
        {/* Global Navigation Bar */}
        <nav className="border-b border-zinc-900 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <span className="text-xl font-black tracking-tight text-white">
              Doorstep<span className="text-amber-500">Gurukul</span>
            </span>
          </div>
        </nav>

        {/* AuthProvider must surround your pages so the Google button works */}
        <AuthProvider>
          <main>{children}</main>
        </AuthProvider>

      </body>
    </html>
  );
}
