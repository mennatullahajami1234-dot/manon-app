// src/app/units/page.jsx
import Link from 'next/link';

export default function UnitsPage() {
  const units = [
    { 
      id: 1, 
      title: "الموقع الجغرافي", 
      subtitle: "حدود الوطن العربي",
      desc: "استكشاف الامتداد من المحيط الأطلسي إلى الخليج العربي.",
      image: "🌍", // هنا يمكنك وضع رابط الصورة الفعلي
      color: "from-blue-600 to-indigo-700" 
    },
    { 
      id: 2, 
      title: "الموقع القاري", 
      subtitle: "آسيا وأفريقيا",
      desc: "تحليل التوزيع الجغرافي للدول العربية عبر القارات.",
      image: "🗺️", 
      color: "from-emerald-600 to-teal-700" 
    },
    { 
      id: 3, 
      title: "المجالات البحرية", 
      subtitle: "البحار والمحيطات",
      desc: "دراسة الأهمية الاستراتيجية للممرات والمضايق العالمية.",
      image: "🌊", 
      color: "from-sky-600 to-blue-800" 
    },
    { 
      id: 4, 
      title: "الإحداثيات الفلكية", 
      subtitle: "خطوط الطول والعرض",
      desc: "تحديد الموقع الفلكي وتأثيره على الأقاليم المناخية.",
      image: "📏", 
      color: "from-violet-600 to-purple-800" 
    },
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* رأس الصفحة الاحترافي */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-r-4 border-indigo-600 pr-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
              المناهج <span className="text-indigo-600">التعليمية.</span>
            </h1>
            <p className="text-slate-500 font-medium text-xl">استكشف وحدات جغرافيا الوطن العربي بنظام التعلم الذكي.</p>
          </div>
          <div className="text-slate-400 font-mono text-sm uppercase tracking-widest hidden md:block">
            Step by step / Geography v4
          </div>
        </div>

        {/* شبكة الوحدات المطورة */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {units.map((unit) => (
            <Link key={unit.id} href={`/unit${unit.id}`} className="group relative">
              <div className="relative h-full bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
                
                {/* منطقة الصورة (Visual Container) */}
                <div className={`h-48 bg-linear-to-br ${unit.color} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                  <span className="text-7xl group-hover:scale-125 transition-transform duration-500 z-10">{unit.image}</span>
                  
                  {/* رقم الوحدة العائم */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-black">
                    UNIT 0{unit.id}
                  </div>
                </div>

                {/* المحتوى النصي */}
                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-slate-400 text-xs font-black uppercase tracking-tighter mb-1">{unit.subtitle}</h3>
                    <h2 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{unit.title}</h2>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {unit.desc}
                  </p>
                  
                  {/* مؤشر الانتقال */}
                  <div className="pt-4 flex items-center gap-2 text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                    استكشف الدرس <span>←</span>
                  </div>
                </div>

                {/* زخرفة هندسية خلفية */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-slate-200/50 rounded-full group-hover:bg-indigo-50 transition-colors duration-500"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}