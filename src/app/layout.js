import "@/app/globals.css";
// ✅ FIXED PATH: Imports directly from your existing components file shown in the screen capture!
import AuthProvider from "@/components/AuthProvider"; 

export const metadata = {
  title: "Doorstep Gurukul | Premium Home Tutoring Network",
  description: "Monitored offline educational matching pipeline for safe home tuitions.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-[#070b13]">
      <body className="min-h-screen bg-[#070b13] antialiased text-slate-100 selection:bg-amber-500 selection:text-black">
        {/* ✅ ENCLOSES LAYOUT CHILDREN NATIVELY USING YOUR EXISTING AUTHPROVIDER COMPONENTS */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
