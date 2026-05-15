// src/app/unit4/page.jsx
"use client";

export default function Unit4() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header - الهوية التعليمية للوحدة الرابعة */}
        <header className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-l from-purple-600 via-indigo-500 to-blue-400"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold tracking-widest">
                GEOGRAPHY / UNIT 04
              </span>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                الإحداثيات <span className="text-purple-400 font-extrabold">الفلكية</span>
              </h1>
              <p className="text-slate-400 font-medium max-w-xl text-lg">
                فهم شبكة خطوط الطول ودوائر العرض وأهميتها في تحديد الوقت والمناخ.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-4xl max-w-xs w-full">
              <h2 className="text-purple-400 font-black mb-3 flex items-center gap-2">
                <span className="text-xl">🌐</span> الموقع الفلكي
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                تحديد موقع الوطن العربي بالنسبة لخطوط الطول ودوائر العرض، وكيف يؤثر ذلك على حياتنا اليومية.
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
                <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-purple-100 italic">4</div>
                <h3 className="text-2xl font-black text-slate-900 italic">شبكة الإحداثيات العالمية</h3>
              </div>
              
              <p className="text-xl text-slate-600 leading-[1.8] text-right mb-10">
                يمتد الوطن العربي فلكياً بين خطي طول <span className="text-purple-600 font-black border-b-2 border-purple-100">60° شرقاً و17° غرباً</span>، وبين دائرتي عرض <span className="text-purple-600 font-black border-b-2 border-purple-100">37.5° شمالاً و2° جنوباً</span>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <BoundaryCard label="خط الطول الرئيسي" value="خط غرينتش" icon="⏱️" />
                <BoundaryCard label="دائرة العرض الرئيسية" value="خط الاستواء" icon="☀️" />
                <BoundaryCard label="مدار يمر بالوسط" value="مدار السرطان" icon="📐" />
                <BoundaryCard label="عدد خطوط الطول" value="77 خط طول" icon="🗺️" />
              </div>
            </div>

            <div className="bg-linear-to-br from-purple-600 to-indigo-700 p-10 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-3 italic">
                  <span className="text-3xl">💡</span> ما الفرق بينهما؟
                </h3>
                <p className="text-purple-50 leading-relaxed font-medium text-lg">
                   تُستخدم <span className="underline decoration-purple-300 underline-offset-4">خطوط الطول</span> لتحديد الزمن وفروق التوقيت، بينما تُستخدم <span className="underline decoration-purple-300 underline-offset-4">دوائر العرض</span> لتقسيم العالم إلى مناطق حرارية وتحديد المناخ.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"></div>
            </div>
          </section>

          {/* القائمة الجانبية - تم حذف زر PDF */}
          <aside className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full flex flex-col">
              <h4 className="text-slate-900 font-black mb-8 flex items-center gap-2 italic">
                <span className="w-2.5 h-2.5 bg-purple-600 rounded-full"></span>
                مفاهيم الوحدة
              </h4>
              <div className="space-y-8 flex-1">
                <ConceptItem title="خطوط الطول" detail="أنصاف دوائر وهمية تبدأ من القطب الشمالي وتنتهي بالجنوبي." />
                <ConceptItem title="دوائر العرض" detail="دوائر وهمية تحيط بالكرة الأرضية وهي غير متساوية في الطول." />
                <ConceptItem title="المنطقة الحرارية" detail="مساحة من الأرض تتميز بخصائص مناخية معينة وفقاً لدوائر العرض." />
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

function BoundaryCard({ label, value, icon }) {
  return (
    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:border-purple-200 hover:shadow-md transition-all duration-300">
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
      <p className="text-purple-600 font-black text-sm mb-1 group-hover:translate-x-1 transition-transform tracking-tight">{title}</p>
      <p className="text-slate-500 text-xs leading-relaxed font-medium">{detail}</p>
    </div>
  );
}