// src/app/about/page.jsx
export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden" dir="rtl">
      {/* خلفية تقنية خفيفة */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [bg-size:16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* القسم الرئيسي - العنوان */}
        <div className="max-w-3xl mb-20 space-y-6">
          <h1 className="text-6xl lg:text-7xl font-black text-slate-900 tracking-tighter leading-none">
            عن مَنصة <span className="text-indigo-600">مَنون.</span>
          </h1>
          <p className="text-2xl text-slate-500 font-medium leading-relaxed">
            نحن نعيد صياغة المحتوى الجغرافي العربي، لنحوله من مجرد أرقام إلى تجربة بصرية وتقنية متكاملة.
          </p>
        </div>

        {/* شبكة المعلومات الاحترافية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* بطاقة الرؤية */}
          <div className="md:col-span-2 group relative p-10 bg-slate-900 rounded-[3rem] text-white overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-l from-indigo-500 to-blue-400"></div>
            <div className="relative z-10 space-y-6">
              <span className="text-indigo-400 font-mono text-sm uppercase tracking-widest">/ الرؤية الاستراتيجية</span>
              <p className="text-3xl font-bold leading-snug">
                "يعد الموقع الجغرافي للوطن العربي الممتد بين <span className="text-indigo-400 underline decoration-2 underline-offset-8">المحيط الأطلسي والخليج العربي</span> حجر الزاوية في العلاقات السياسية والاقتصادية العالمية."
              </p>
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/20 blur-3xl rounded-full"></div>
          </div>

          {/* بطاقة الهدف */}
          <div className="p-10 bg-indigo-50 rounded-[3rem] border border-indigo-100 flex flex-col justify-between">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-indigo-900 mb-4 text-right">مهمتنا</h3>
              <p className="text-indigo-700/80 font-medium text-right leading-relaxed text-sm">
                تبسيط المفاهيم الجغرافية المعقدة وفهم تأثير امتداد الوطن العربي بين خطوط الطول ودوائر العرض على التنوع البيئي.
              </p>
            </div>
          </div>

          {/* إحصائيات سريعة - مستمدة من المحتوى */}
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <StatBox label="نقطة تلاقي" value="03 قارات" />
            <StatBox label="الحد الغربي" value="الأطلسي" />
            <StatBox label="الحد الشرقي" value="الخليج العربي" />
            <StatBox label="التغطية الفلكية" value="10° - 37° N" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="p-8 bg-white border border-slate-100 rounded-4xl hover:shadow-xl hover:shadow-slate-100 transition-all text-right">
      <p className="text-slate-400 text-xs font-bold uppercase mb-2 tracking-tighter">{label}</p>
      <h4 className="text-xl font-black text-slate-900">{value}</h4>
    </div>
  );
}