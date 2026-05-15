// src/app/exam/page.jsx
"use client";

import { useState } from "react";

// بيانات الأسئلة العشرة الشاملة للوحدات الأربع
const quizData = [
  {
    id: 1,
    question: "يمتد الوطن العربي فلكياً بين خطي طول 60° شرقاً و 17° غرباً. ما هي الأهمية الأساسية لخطوط الطول هذه؟",
    options: [
      "تحديد الزمن وفروق التوقيت بين الدول المختلفة.",
      "تقسيم العالم إلى مناطق حرارية مناخية.",
      "تحديد كمية الأمطار السنوية الهاطلة.",
      "قياس المسافات البرية بين المدن العربية."
    ],
    correctAnswer: 0,
    rationale: "خطوط الطول هي أنصاف دوائر وهمية تُستخدم بشكل رئيسي لحساب الزمن ومعرفة فروق التوقيت بناءً على دوران الأرض حول نفسها."
  },
  {
    id: 2,
    question: "يتوزع الوطن العربي بين قارتي آسيا وأفريقيا، ما هو المسطح المائي الفاصل الرئيسي بين هذين الجناحين؟",
    options: [
      "الخليج العربي",
      "البحر الأحمر",
      "البحر المتوسط",
      "بحر العرب"
    ],
    correctAnswer: 1,
    rationale: "البحر الأحمر يمثل الحوض المائي الممتد طولياً والذي يفصل الجناح العربي الآسيوي عن الجناح العربي الأفريقي."
  },
  {
    id: 3,
    question: "بالرغم من أن عدد دول الجناح الآسيوي (12 دولة) أكبر من الجناح الأفريقي (10 دول)، إلا أن الجناح الأفريقي يشغل المساحة الأكبر. ما هي النسبة التقريبية لمساحة الجناح الأفريقي؟",
    options: [
      "28% من المساحة الإجمالية.",
      "50% من المساحة الإجمالية.",
      "72% من المساحة الإجمالية.",
      "90% من المساحة الإجمالية."
    ],
    correctAnswer: 2,
    rationale: "يمتلك الجناح الأفريقي المساحة الأكبر من الوطن العربي بنسبة تصل تقريباً إلى 72% بفضل مساحات دوله الشاسعة كالجزائر والسودان وليبيا."
  },
  {
    id: 4,
    question: "أي من المضايق التالية يعتبر ممراً مائياً عربياً خالصاً، حيث تشرف عليه دولتان عربيتان من الجهتين؟",
    options: [
      "مضيق هرمز",
      "مضيق جبل طارق",
      "مضيق باب المندب",
      "قناة السويس"
    ],
    correctAnswer: 2,
    rationale: "مضيق باب المندب يقع تحت إشراف اليمن وجيبوتي، وكلاهما دولتان عربيتان، مما يجعله ممراً عربياً خالصاً."
  },
  {
    id: 5,
    question: "إذا علمت أن الجزائر هي كبرى دول الجناح الأفريقي مساحةً، فما هي كبرى دول الجناح الآسيوي مساحةً؟",
    options: [
      "المملكة العربية السعودية",
      "جمهورية مصر العربية",
      "جمهورية العراق",
      "سلطنة عمان"
    ],
    correctAnswer: 0,
    rationale: "تعد السعودية أكبر الدول العربية مساحةً في الجناح الآسيوي وتغطي معظم شبه الجزيرة العربية."
  },
  {
    id: 6,
    question: "ما هي أصغر الدول العربية مساحةً على الإطلاق، وأين تقع؟",
    options: [
      "جزر القمر - المحيط الهندي",
      "البحرين - الجناح الآسيوي",
      "لبنان - حوض البحر المتوسط",
      "الكويت - شمال الخليج العربي"
    ],
    correctAnswer: 1,
    rationale: "تعتبر مملكة البحرين أصغر دولة عربية من حيث المساحة، وهي عبارة عن أرخبيل جزر يقع في الخليج العربي."
  },
  {
    id: 7,
    question: "تُعرف دوائر العرض بأنها دوائر وهمية تحيط بالكرة الأرضية. ما هي الدائرة الرئيسية التي يرتكز عليها نظام العرض؟",
    options: [
      "مدار الجدي",
      "خط الاستواء",
      "خط غرينتش",
      "الدائرة القطبية الشمالية"
    ],
    correctAnswer: 1,
    rationale: "خط الاستواء هو دائرة العرض الرئيسية (0°)، ويمر بالأطراف الجنوبية للوطن العربي وتُستخدم الدوائر لتحديد المناطق الحرارية."
  },
  {
    id: 8,
    question: "يمتلك الوطن العربي موقعاً جغرافياً فريداً يصفه العلماء بـ 'التوسط'. ماذا يعني هذا المصطلح جغرافياً؟",
    options: [
      "وقوعه في قلب قارات العالم القديم (آسيا، أفريقيا، أوروبا).",
      "أن مساحته تتوسط مساحات قارات العالم الجديد.",
      "أنه يحتوي على أعداد متساوية من السكان في كل دولة.",
      "أن مناخه معتدل تماماً في جميع فصول السنة."
    ],
    correctAnswer: 0,
    rationale: "ميزة التوسط تعني وقوعه كنتقة التقاء واتصال بين قارات العالم القديم الثلاث، مما يسهل الحركة التجارية والثقافية."
  },
  {
    id: 9,
    question: "يربط ممر مائي اصطناعي وهام بين البحر المتوسط والبحر الأحمر، وتتحكم فيه دولة عربية واحدة بالكامل. ما هو هذا الممر？",
    options: [
      "مضيق جبل طارق",
      "مضيق هرمز",
      "قناة السويس",
      "مضيق باب المندب"
    ],
    correctAnswer: 2,
    rationale: "قناة السويس هي قناة ملاحية اصطناعية حفرها الإنسان لتصل البحرين الأحمر والمتوسط، وتديرها مصر بشكل كامل."
  },
  {
    id: 10,
    question: "يحد الوطن العربي من جهة الغرب مانع طبيعي مائي شاسع يمتد لمسافات طويلة، ما هو هذا الحد؟",
    options: [
      "المحيط الهندي",
      "المحيط الأطلسي",
      "الصحراء الكبرى",
      "جبال زاگروس"
    ],
    correctAnswer: 1,
    rationale: "يحد الوطن العربي من الغرب المحيط الأطلسي، حيث تطل عليه دول مثل المغرب وموريتانيا."
  }
];

export default function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  // دالة لتشغيل المؤثرات الصوتية
  const playSound = (type) => {
    const audio = new Audio(type === "correct" ? "/success.mp3" : "/wrong.mp3");
    audio.play().catch((err) => console.log("Audio play blocked or deferred:", err));
  };

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isAnswered) return;

    const isCorrect = selectedOption === quizData[currentQuestion].correctAnswer;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
      playSound("correct"); // تشغيل صوت الإجابة الصحيحة
    } else {
      playSound("wrong"); // تشغيل صوت الإجابة الخاطئة
    }

    setUserAnswers((prev) => [...prev, selectedOption]);
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
    setUserAnswers([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6 font-sans" dir="rtl">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header - عنوان الاختبار */}
        <header className="relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-l from-indigo-500 via-purple-500 to-sky-500"></div>
          <div className="flex justify-between items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold mb-2">
                GEOGRAPHY EXAM
              </span>
              <h1 className="text-3xl font-black tracking-tight">الاختبار الشامل للوحدات</h1>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-2xl text-center">
              <span className="text-xs block text-slate-400 font-bold">الدرجة الحالية</span>
              <span className="text-xl font-black text-sky-400">{score} / {quizData.length}</span>
            </div>
          </div>
        </header>

        {!showResults ? (
          <main className="space-y-6">
            {/* بطاقة السؤال والعداد */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                  السؤال {currentQuestion + 1} من {quizData.length}
                </span>
                <div className="w-1/3 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-relaxed">
                {quizData[currentQuestion].question}
              </h2>

              {/* خيارات الإجابة */}
              <div className="grid grid-cols-1 gap-3 pt-2">
                {quizData[currentQuestion].options.map((option, index) => {
                  let optionStyle = "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100";
                  
                  if (selectedOption === index && !isAnswered) {
                    optionStyle = "border-indigo-600 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-600/20";
                  }

                  if (isAnswered) {
                    if (index === quizData[currentQuestion].correctAnswer) {
                      optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                    } else if (selectedOption === index) {
                      optionStyle = "border-rose-500 bg-rose-50 text-rose-900 line-through";
                    } else {
                      optionStyle = "border-slate-100 bg-slate-50/50 text-slate-400 cursor-not-allowed";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleOptionClick(index)}
                      disabled={isAnswered}
                      className={`w-full text-right p-5 rounded-2xl border text-base font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${optionStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswered && index === quizData[currentQuestion].correctAnswer && (
                        <span className="text-emerald-600 text-xl font-bold">✓</span>
                      )}
                      {isAnswered && selectedOption === index && index !== quizData[currentQuestion].correctAnswer && (
                        <span className="text-rose-600 text-xl font-bold">✗</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* التفسير العلمي بعد الإجابة */}
              {isAnswered && (
                <div className="bg-amber-50/70 border border-amber-200/60 p-5 rounded-2xl mt-4 animate-fade-in">
                  <p className="text-sm font-bold text-amber-800 mb-1">💡 التفسير الجغرافي العلمي:</p>
                  <p className="text-sm text-amber-900/90 leading-relaxed">{quizData[currentQuestion].rationale}</p>
                </div>
              )}
            </div>

            {/* أزرار التحكم والتقدم */}
            <div className="flex justify-end">
              {!isAnswered ? (
                <button
                  onClick={handleConfirmAnswer}
                  disabled={selectedOption === null}
                  className={`px-8 py-4 rounded-xl text-white font-bold shadow-md transition-all ${
                    selectedOption !== null 
                      ? "bg-indigo-600 hover:bg-indigo-700 cursor-pointer" 
                      : "bg-slate-300 cursor-not-allowed"
                  }`}
                >
                  تأكيد الإجابة
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold shadow-md transition-all cursor-pointer"
                >
                  {currentQuestion + 1 === quizData.length ? "عرض النتيجة النهائية" : "السؤال التالي ←"}
                </button>
              )}
            </div>
          </main>
        ) : (
          /* شاشة النتيجة النهائية */
          <main className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm text-center space-y-8 animate-fade-in">
            <div className="space-y-3">
              <div className="text-6xl">🏆</div>
              <h2 className="text-3xl font-black text-slate-950">اكتمل الاختبار بنجاح!</h2>
              <p className="text-slate-500 font-medium text-lg">لقد قمت بإنهاء اختبار الجغرافيا الشامل.</p>
            </div>

            {/* صندوق الدرجة الكبيرة */}
            <div className="bg-slate-900 text-white rounded-[2rem] p-8 max-w-sm mx-auto shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-purple-600/20"></div>
              <span className="text-sm font-bold text-slate-400 block tracking-widest uppercase">درجتك النهائية</span>
              <span className="text-6xl font-black block my-2 text-sky-400">{score} <span className="text-3xl text-white">/ {quizData.length}</span></span>
              <span className="text-sm font-medium text-slate-300">
                {score >= 8 ? "أداء ممتاز! أنت مستعد تماماً." : score >= 5 ? "أداء جيد، يمكنك مراجعة بعض المفاهيم الفائتة." : "تحتاج إلى مراجعة الوحدات التعليمية مرة أخرى."}
              </span>
            </div>

            {/* مراجعة سريعة للأسئلة */}
            <div className="text-right space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-lg font-black text-slate-900">ملخص الإجابات:</h3>
              <div className="space-y-3">
                {quizData.map((item, idx) => (
                  <div key={item.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex justify-between items-center text-sm">
                    <span className="font-bold text-slate-700">السؤال {idx + 1}</span>
                    <span className={userAnswers[idx] === item.correctAnswer ? "text-emerald-600 font-bold" : "text-rose-600 font-bold"}>
                      {userAnswers[idx] === item.correctAnswer ? "إجابة صحيحة ✓" : "إجابة خاطئة ✗"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleResetQuiz}
              className="w-full sm:w-auto px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg transition-all cursor-pointer"
            >
              إعادة محاولة الاختبار
            </button>
          </main>
        )}

      </div>
    </div>
  );
}