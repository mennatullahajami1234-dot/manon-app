// src/app/unit2/page.jsx
"use client";

export default function Unit2() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header - الهوية التعليمية للوحدة الثانية */}
        <header className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
          {/* شريط التدرج العلوي بألوان مختلفة للتمييز (Emerald) */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-l from-emerald-500 via-teal-500 to-cyan-500"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-widest">
                GEOGRAPHY / UNIT 02
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                توزيع <span className="text-emerald-400 font-extrabold">القارات</span>
              </h1>
              <p className="text-slate-400 font-medium max-w-xl text-lg">
                دراسة انقسام دول الوطن العربي بين قارتي آسيا وأفريقيا والروابط الجغرافية بينهما.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-4xl max-w-xs w-full">
              <h2 className="text-emerald-400 font-black mb-3 flex items-center gap-2">
                <span className="text-xl">🗺️</span> الهدف التعليمي
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                تصنيف الدول العربية حسب موقعها القاري وتحليل التباين في المساحات بين الجناحين الآسيوي والأفريقي.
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
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-emerald-100 italic">2</div>
                <h3 className="text-2xl font-black text-slate-900 italic">أجنحة الوطن العربي</h3>
              </div>
              
              <p className="text-xl text-slate-600 leading-[1.8] text-right mb-10">
                رغم أن عدد دول <span className="text-emerald-600 font-black border-b-2 border-emerald-100">الجناح الآسيوي</span> أكبر عدداً، إلا أن <span className="text-emerald-600 font-black border-b-2 border-emerald-100">الجناح الأفريقي</span> يمتلك المساحة الأكبر بنسبة تصل إلى 72%.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BoundaryCard label="عدد دول أفريقيا" value="10 دول عربية" icon="🌍" />
                <BoundaryCard label="عدد دول آسيا" value="12 دولة عربية" icon="🕌" />
                <BoundaryCard label="المساحة الأفريقية" value="72% من الإجمالي" icon="📊" />
                <BoundaryCard label="المساحة الآسيوية" value="28% من الإجمالي" icon="📈" />
              </div>
            </div>

            {/* معلومة استراتيجية */}
            <div className="bg-linear-to-br from-emerald-600 to-teal-700 p-10 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-3 italic">
                  <span className="text-3xl">💡</span> ترابط القارات
                </h3>
                <p className="text-emerald-50 leading-relaxed font-medium text-lg">
                   يمثل <span className="underline decoration-emerald-300 underline-offset-4">البحر الأحمر</span> الفاصل المائي الرئيسي بين الجناحين، بينما تظل قناة السويس أهم ممر يربط بينهما تجارياً.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
            </div>
          </section>

          {/* القائمة الجانبية - تم حذف زر تحميل خريطة القارات */}
          <aside className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full flex flex-col">
              <h4 className="text-slate-900 font-black mb-8 flex items-center gap-2 italic">
                <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full"></span>
                تصنيف الدول
              </h4>
              <div className="space-y-8 flex-1">
                <ConceptItem title="كبرى دول أفريقيا" detail="الجزائر هي أكبر دولة عربية من حيث المساحة في هذا الجناح." />
                <ConceptItem title="كبرى دول آسيا" detail="السعودية هي أكبر دولة عربية مساحةً في الجناح الآسيوي." />
                <ConceptItem title="أصغر دولة" detail="البحرين تعتبر أصغر الدول العربية مساحةً وتقع في الجناح الآسيوي." />
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

// مكونات فرعية (Components) بنفس التنسيق
function BoundaryCard({ label, value, icon }) {
  return (
    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-emerald-200 hover:shadow-md transition-all duration-300">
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
      <p className="text-emerald-600 font-black text-sm mb-1 group-hover:translate-x-1 transition-transform tracking-tight">{title}</p>
      <p className="text-slate-500 text-xs leading-relaxed font-medium">{detail}</p>
    </div>
  );
}