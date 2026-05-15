// src/app/unit3/page.jsx
"use client";

export default function Unit3() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header - الهوية التعليمية للوحدة الثالثة */}
        <header className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
          {/* شريط التدرج العلوي بألوان المحيطات (Blue to Sky) */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-l from-blue-600 via-sky-500 to-indigo-400"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold tracking-widest">
                GEOGRAPHY / UNIT 03
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                البحار <span className="text-sky-400 font-extrabold">والممرات</span>
              </h1>
              <p className="text-slate-400 font-medium max-w-xl text-lg">
                تحليل المسطحات المائية والمضايق الاستراتيجية التي تشرف عليها الدول العربية.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-4xl max-w-xs w-full">
              <h2 className="text-sky-400 font-black mb-3 flex items-center gap-2">
                <span className="text-xl">⚓</span> الأهمية التجارية
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                دراسة كيفية تحكم الوطن العربي في أهم طرق الملاحة العالمية عبر أذرعه المائية الثلاثة ومضايقه الحيوية.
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
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-100 italic">3</div>
                <h3 className="text-2xl font-black text-slate-900 italic">المسطحات والأذرع المائية</h3>
              </div>
              
              <p className="text-xl text-slate-600 leading-[1.8] text-right mb-10">
                يشرف الوطن العربي على <span className="text-blue-600 font-black border-b-2 border-blue-100">ثلاثة أذرع مائية</span> هامة تلعب دوراً خطيراً في التجارة العالمية، وتربط بين قارات العالم الثلاث.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BoundaryCard label="البحر الرئيسي" value="البحر المتوسط" icon="🌊" />
                <BoundaryCard label="المنفذ الجنوبي" value="البحر الأحمر" icon="🚩" />
                <BoundaryCard label="الممر الشرقي" value="الخليج العربي" icon="🚢" />
                <BoundaryCard label="المحيطات" value="الأطلسي والهندي" icon="🌐" />
              </div>
            </div>

            {/* معلومة استراتيجية عن المضايق */}
            <div className="bg-linear-to-br from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-3 italic">
                  <span className="text-3xl">🛡️</span> المضايق الاستراتيجية
                </h3>
                <p className="text-blue-50 leading-relaxed font-medium text-lg">
                   يتحكم الوطن العربي في 4 ممرات مائية عالمية: <span className="underline decoration-sky-300 underline-offset-4">مضيق هرمز، مضيق باب المندب، مضيق جبل طارق، وقناة السويس</span>.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
            </div>
          </section>

          {/* القائمة الجانبية - تم حذف زر PDF */}
          <aside className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full flex flex-col">
              <h4 className="text-slate-900 font-black mb-8 flex items-center gap-2 italic">
                <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
                أهم الممرات
              </h4>
              <div className="space-y-8 flex-1">
                <ConceptItem title="قناة السويس" detail="أهم طريق ملاحي في العالم يربط بين البحرين الأحمر والمتوسط." />
                <ConceptItem title="مضيق جبل طارق" detail="يصل بين البحر المتوسط والمحيط الأطلسي وتشرِف عليه المغرب." />
                <ConceptItem title="مضيق باب المندب" detail="ممر عربي خالص يصل البحر الأحمر بالمحيط الهندي." />
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

// مكونات فرعية (Components) متسقة مع التصميم العام
function BoundaryCard({ label, value, icon }) {
  return (
    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-blue-200 hover:shadow-md transition-all duration-300">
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
      <p className="text-blue-600 font-black text-sm mb-1 group-hover:translate-x-1 transition-transform tracking-tight">{title}</p>
      <p className="text-slate-500 text-xs leading-relaxed font-medium">{detail}</p>
    </div>
  );
}