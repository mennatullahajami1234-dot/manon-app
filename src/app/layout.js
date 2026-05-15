// src/app/layout.js
import "./globals.css";

export const metadata = {
  title: "منصة منون التعليمية | جغرافيا الوطن العربي",
  description: "استكشف جغرافيا الوطن العربي بأسلوب تقني تفاعلي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-slate-50 text-slate-900 font-sans">
        {/* Header الاحترافي المحدث */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <span className="text-white text-2xl font-black">M</span>
              </div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-l from-indigo-600 to-blue-500">
                مَنصة مَنون
              </h1>
            </div>

            {/* قائمة التنقل المحدثة */}
            <nav className="hidden md:flex items-center gap-8 font-bold text-slate-600">
              <a href="/" className="hover:text-indigo-600 transition-colors">الرئيسية</a>
              <a href="/units" className="hover:text-indigo-600 transition-colors">الوحدات التعليمية</a>
              <a href="/exam" className="hover:text-indigo-600 transition-colors">مركز الاختبارات</a>
              
              {/* الرابط المضاف حديثاً بتصميم مميز */}
              <a 
                href="/about" 
                className="bg-indigo-50 text-indigo-700 px-5 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition-all border border-indigo-100"
              >
                عن المنصة
              </a>
            </nav>
          </div>
        </header>

        <main className="min-h-[80vh]">{children}</main>

        {/* Footer */}
        <footer className="bg-slate-900 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex justify-center gap-6 mb-6 text-slate-400 text-sm font-bold">
              <a href="/" className="hover:text-white">الرئيسية</a>
              <a href="/units" className="hover:text-white">الوحدات</a>
              <a href="/about" className="hover:text-white">عن منون</a>
            </div>
            <p className="text-slate-400 font-medium">تم التطوير لدعم المحتوى التعليمي العربي بلمسة تقنية عصرية</p>
            <p className="text-slate-500 text-sm mt-3">© 2026 مشروع manon-app</p>
          </div>
        </footer>
      </body>
    </html>
  );
}