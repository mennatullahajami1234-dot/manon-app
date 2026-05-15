// src/app/unit1/page.jsx
"use client"; // إضافة هذه العلامة لضمان عمل المكونات التفاعلية

export default function Unit1() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header - الهوية التعليمية */}
        <header className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
          {/* شريط التدرج العلوي */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-l from-indigo-500 via-purple-500 to-blue-500"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold tracking-widest">
                GEOGRAPHY / UNIT 01
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                الموقع <span className="text-indigo-400 font-extrabold">الجغرافي</span>
              </h1>
              <p className="text-slate-400 font-medium max-w-xl text-lg">
                تحليل الامتداد الاستراتيجي للوطن العربي من المحيط إلى الخليج.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-4xl max-w-xs w-full">
              <h2 className="text-indigo-400 font-black mb-3 flex items-center gap-2">
                <span className="text-xl">🎯</span> الهدف التعليمي
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                تحديد الموقع الجغرافي بدقة واستنتاج الأهمية الاستراتيجية المترتبة على إشرافه على المضايق.
              </p>
            </div>
          </div>
        </header>

        {/* شبكة المحتوى */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* القسم الرئيسي */}
          <section className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-100 italic">1</div>
                <h3 className="text-2xl font-black text-slate-900 italic">الحدود الاستراتيجية</h3>
              </div>
              
              <p className="text-xl text-slate-600 leading-[1.8] text-right mb-10">
                يمتد الوطن العربي من <span className="text-indigo-600 font-black border-b-2 border-indigo-100">المحيط الأطلسي</span> غرباً حتى <span className="text-indigo-600 font-black border-b-2 border-indigo-100">الخليج العربي</span> شرقاً، ومن البحر المتوسط شمالاً حتى الصحراء الكبرى جنوباً.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BoundaryCard label="الشمال" value="البحر المتوسط" icon="🌊" />
                <BoundaryCard label="الجنوب" value="الصحراء الكبرى" icon="🏜️" />
                <BoundaryCard label="الشرق" value="الخليج العربي" icon="🚢" />
                <BoundaryCard label="الغرب" value="المحيط الأطلسي" icon="🌎" />
              </div>
            </div>

            {/* الأهمية الاستراتيجية */}
            <div className="bg-linear-to-br from-indigo-600 to-blue-700 p-10 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-3 italic">
                  <span className="text-3xl">⭐</span> الأهمية الاستراتيجية
                </h3>
                <p className="text-indigo-50 leading-relaxed font-medium text-lg">
                   يمتع الوطن العربي بموقع فريد يربط بين ثلاث قارات هي: <span className="underline decoration-indigo-300 underline-offset-4">آسيا وأفريقيا وأوروبا</span>، مما يجعله المتحكم في طرق التجارة العالمية.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
            </div>
          </section>

          {/* القائمة الجانبية - تم حذف زر تحميل ملف PDF */}
          <aside className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full flex flex-col">
              <h4 className="text-slate-900 font-black mb-8 flex items-center gap-2 italic">
                <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></span>
                مفاهيم الوحدة
              </h4>
              <div className="space-y-8 flex-1">
                <ConceptItem title="الموقع الفلكي" detail="الامتداد بين خطوط الطول ودوائر العرض الجغرافية." />
                <ConceptItem title="المضايق البحرية" detail="ممرات مائية تربط المسطحات المائية الكبيرة." />
                <ConceptItem title="التوسط" detail="وقوع الوطن العربي في قلب العالم القديم." />
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

// مكونات فرعية (Components) لتنظيم الكود ومنع التكرار
function BoundaryCard({ label, value, icon }) {
  return (
    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all duration-300">
      <div className="text-right">
        <p className="text-slate-400 text-[10px] font-black uppercase mb-1 tracking-widest">{label}</p>
        <p className="text-slate-900 font-bold text-lg">{value}</p>
      </div>
      <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{icon}</span>
    </div>
  );
}

function ConceptItem({ title, detail }) {
  return (
    <div className="group">
      <p className="text-indigo-600 font-black text-sm mb-1 group-hover:translate-x-1 transition-transform tracking-tight">{title}</p>
      <p className="text-slate-500 text-xs leading-relaxed font-medium">{detail}</p>
    </div>
  );
}