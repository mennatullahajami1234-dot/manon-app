// src/app/page.js
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white">
      {/* خلفية تقنية خفيفة (Grid Pattern) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          
          {/* الجانب النصي: هندسة المحتوى */}
          <div className="flex-1 text-right space-y-10 z-10">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              نظام التعلم الجغرافي v4.0
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-none tracking-tighter">
              منصة <span className="text-indigo-600">مَنون</span> <br />
              <span className="text-slate-400 font-light">مستقبل المعرفة.</span>
            </h1>
            
            <p className="text-xl text-slate-500 leading-relaxed max-w-xl border-r-2 border-indigo-100 pr-6">
              تحليل دقيق للموقع الاستراتيجي العربي الممتد بين 
              <span className="text-slate-900 font-bold"> 17° غرباً و 60° شرقاً </span> 
              ليشكل جسراً حضارياً يربط قارات العالم القديم.
            </p>

            <div className="flex flex-wrap gap-5 pt-6">
              <Link href="/units" className="px-12 py-5 bg-indigo-600 text-white rounded-full font-bold text-lg hover:bg-black transition-all shadow-[0_20px_50px_rgba(79,70,229,0.3)]">
                استعرض الوحدات
              </Link>
              <Link href="/about" className="px-12 py-5 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:border-indigo-600 transition-all">
                عن المشروع
              </Link>
            </div>
          </div>

          {/* الجانب البصري: لوحة البيانات الاحترافية (بدون صور) */}
          <div className="flex-1 w-full max-w-2xl">
            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-inner">
              
              {/* بطاقة إحصائية 1 */}
              <div className="col-span-2 bg-white p-8 rounded-4xl border border-slate-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600"></div>
                <p className="text-slate-400 text-sm font-bold mb-2">النطاق الفلكي</p>
                <h3 className="text-4xl font-black text-slate-900">10° - 37° <span className="text-indigo-600">N</span></h3>
                <p className="text-slate-500 text-xs mt-4 font-mono">NORTH LATITUDE RANGE</p>
              </div>

              {/* بطاقة إحصائية 2 */}
              <div className="bg-indigo-600 p-8 rounded-4xl text-white shadow-xl shadow-indigo-100">
                <p className="text-indigo-200 text-sm font-bold mb-2">قارات التلاقي</p>
                <h3 className="text-5xl font-black italic">03</h3>
                <p className="text-indigo-100 text-[10px] mt-4 uppercase tracking-widest">Asia • Africa • Europe</p>
              </div>

              {/* بطاقة إحصائية 3 */}
              <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm">
                <p className="text-slate-400 text-sm font-bold mb-2">المحيطات</p>
                <h3 className="text-4xl font-black text-slate-900">02</h3>
                <div className="flex gap-2 mt-4">
                  <span className="w-full h-1 bg-indigo-100 rounded-full"></span>
                  <span className="w-1/2 h-1 bg-indigo-600 rounded-full"></span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* قسم المنهج - بطاقات Minimalist */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto border-t border-slate-100 pt-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-4xl font-black text-slate-900 leading-tight">
              هندسة المحتوى <br /> التعليمي لعام 2026
            </h2>
            <p className="text-slate-500 max-w-sm text-right font-medium italic">
              "نقطة تلاقي هامة تساهم في التنوع المناخي والبيئي والثروات الطبيعية."
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <Feature title="الامتداد القاري" number="01" detail="تحليل دقيق لتوزيع الدول العربية بين قارتي آسيا وأفريقيا والقيمة الحضارية الناتجة." />
            <Feature title="السيادة المائية" number="02" detail="إشراف كامل على أهم المضايق العالمية والبحار والمحيطات (الأطلسي والهندي)." />
            <Feature title="التنوع التضاريسي" number="03" detail="دراسة السلاسل الجبلية كجبال أطلس والحجاز، والسهول الساحلية والفيضية." />
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({ title, number, detail }) {
  return (
    <div className="group space-y-6">
      <div className="text-sm font-mono text-indigo-600 font-bold tracking-tighter">/ {number}</div>
      <h3 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-sm font-medium">{detail}</p>
      <div className="h-0.5 w-12 bg-slate-200 group-hover:w-full group-hover:bg-indigo-600 transition-all duration-500"></div>
    </div>
  );
}