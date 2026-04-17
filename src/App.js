import React, { useState, useEffect } from 'react';
import { 
  Thermometer, 
  Layers, 
  Users, 
  Play, 
  RotateCcw, 
  BookOpen, 
  Activity, 
  HelpCircle, 
  Lightbulb,
  FlaskConical,
  Zap,
  Flame,
  Utensils,
  Wind,
  CheckCircle2,
  Droplets
} from 'lucide-react';

const App = () => {
  const [currentFactor, setCurrentFactor] = useState(1); // Default to Temperature
  const [activeTab, setActiveTab] = useState(2); // Default to Experiment tab
  
  // Experiment State
  const [setting, setSetting] = useState(1); // 1: Cold, 2: Warm, 3: Hot
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  
  // Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAns, setSelectedAns] = useState(null);

  const factorsData = {
    1: {
      id: 1,
      title: "درجة الحرارة",
      color: "red",
      icon: <Thermometer className="w-6 h-6" />,
      bg: "bg-red-900/20",
      border: "border-red-500",
      text: "text-red-400",
      btn: "bg-red-600 hover:bg-red-500",
      explanation: "زيادة الحرارة تزيد من طاقة الحركة للجزيئات، مما يجعل تصادماتها أسرع وأقوى وأكثر تكراراً.",
      expSettings: ["ماء بارد (10°C)", "ماء دافئ (40°C)", "ماء ساخن (80°C)"],
      apps: [
        { title: "طهي الطعام", desc: "نستخدم النار لرفع الحرارة وتسريع نضج الطعام.", icon: <Flame /> },
        { title: "الثلاجة", desc: "نخفض الحرارة لتبطئ التفاعلات الكيميائية التي تفسد الطعام.", icon: <Activity /> }
      ],
      questions: [
        { q: "ماذا يحدث لسرعة الجزيئات عند تسخينها؟", options: ["تقل", "تزداد", "تتوقف"], a: 1 },
        { q: "لماذا يذوب السكر أسرع في الشاي الساخن؟", options: ["لأن الجزيئات تتحرك أسرع", "لأن الشاي لونه أغمق", "لأن الكوب أكبر"], a: 0 }
      ]
    },
    2: {
      id: 2,
      title: "مساحة السطح",
      color: "emerald",
      icon: <Layers className="w-6 h-6" />,
      bg: "bg-emerald-900/20",
      border: "border-emerald-500",
      text: "text-emerald-400",
      btn: "bg-emerald-600 hover:bg-emerald-500",
      explanation: "تفتيت المادة يزيد من المساحة المعرضة للتفاعل، مما يسمح لجزيئات أكثر بالمشاركة في وقت واحد.",
      expSettings: ["قرص كامل صلب", "قرص مقسم 4 أقسام", "مسحوق ناعم"],
      apps: [
        { title: "مضغ الطعام", desc: "تفتيت الطعام بالأسنان يسرع عملية الهضم الكيميائي.", icon: <Utensils /> },
        { title: "إشعال الحطب", desc: "القطع الصغيرة تشتعل أسرع من الجذوع الكبيرة.", icon: <Zap /> }
      ],
      questions: [
        { q: "أي الأشكال له مساحة سطح أكبر؟", options: ["قرص كامل", "قرص مقسم 4 قطع", "مسحوق ناعم"], a: 2 },
        { q: "لماذا نستخدم نشارة الخشب لإشعال النار؟", options: ["لأنها أرخص", "لأن مساحة سطحها أكبر", "لأن لونها فاتح"], a: 1 }
      ]
    },
    3: {
      id: 3,
      title: "التركيز",
      color: "indigo",
      icon: <Users className="w-6 h-6" />,
      bg: "bg-indigo-900/20",
      border: "border-indigo-500",
      text: "text-indigo-400",
      btn: "bg-indigo-600 hover:bg-indigo-500",
      explanation: "زيادة التركيز تعني زحاماً أكبر للجزيئات في نفس الحجم، مما يرفع احتمالية التصادم.",
      expSettings: ["تركيز مخفف", "تركيز مرتفع"],
      apps: [
        { title: "الأكسجين الطبي", desc: "يستخدم بتركيز عالي لزيادة سرعة انتشاره في دم المريض.", icon: <Wind /> },
        { title: "المنظفات", desc: "المنظف المركز يزيل البقع أسرع من المخفف.", icon: <Activity /> }
      ],
      questions: [
        { q: "زيادة التركيز تؤدي إلى زيادة عدد...", options: ["الجزيئات", "الأوعية", "الألوان"], a: 0 },
        { q: "لماذا يشتعل سلك المواعين بشدة في الأكسجين النقي؟", options: ["بسبب الحرارة", "بسبب زيادة التركيز", "بسبب الضغط"], a: 1 }
      ]
    }
  };

  const currentData = factorsData[currentFactor];

  useEffect(() => {
    let interval;
    if (isRunning && progress < 100) {
      interval = setInterval(() => {
        let rate = 1;
        // Logic for rate based on factor and setting
        if (currentFactor === 1) { // Temperature
          if (setting === 1) rate = 0.5; // Cold
          if (setting === 2) rate = 1.5; // Warm
          if (setting === 3) rate = 4.0; // Hot
        } else if (currentFactor === 2) { // Surface Area
          if (setting === 1) rate = 0.5;
          if (setting === 2) rate = 1.8;
          if (setting === 3) rate = 4.5;
        } else if (currentFactor === 3) { // Concentration
          rate = setting === 1 ? 0.9 : 4.5;
        }

        setProgress(prev => Math.min(prev + rate, 100));
        setTime(prev => prev + 0.1);
      }, 100);
    } else {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, progress, currentFactor, setting]);

  const resetExp = () => {
    setIsRunning(false);
    setProgress(0);
    setTime(0);
  };

  const handleAnswer = (idx) => {
    if (selectedAns !== null) return;
    setSelectedAns(idx);
    if (idx === currentData.questions[quizIndex].a) setScore(score + 1);
    setTimeout(() => {
      if (quizIndex < currentData.questions.length - 1) {
        setQuizIndex(quizIndex + 1);
        setSelectedAns(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-950 text-slate-200 font-sans p-2 md:p-6">
      
      {/* Administrative Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center items-center">
            <div className="flex flex-col items-center gap-1">
              <span className="text-blue-400 text-[10px] uppercase tracking-widest font-bold">إعداد المعلمة</span>
              <span className="text-white font-bold text-sm">نشوى لطفي</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-r border-slate-800 hidden md:flex">
              <span className="text-emerald-400 text-[10px] uppercase tracking-widest font-bold">رئيسة القسم</span>
              <span className="text-white font-bold text-sm">هيا الزوين</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-r border-slate-800 hidden md:flex">
              <span className="text-amber-400 text-[10px] uppercase tracking-widest font-bold">الموجهة الفنية</span>
              <span className="text-white font-bold text-sm">حنان المطيري</span>
            </div>
            <div className="flex flex-col items-center gap-1 border-r border-slate-800 hidden md:flex">
              <span className="text-rose-400 text-[10px] uppercase tracking-widest font-bold">مديرة المدرسة</span>
              <span className="text-white font-bold text-sm">باسمة عبدالملك</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <header className="text-center py-2">
          <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-1">مختبر الكيمياء التفاعلي</h1>
        </header>

        {/* Factors Selection */}
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map(id => (
            <button 
              key={id}
              onClick={() => { setCurrentFactor(id); setActiveTab(1); resetExp(); setShowResult(false); setQuizIndex(0); setScore(0); setSelectedAns(null); setSetting(1); }}
              className={`p-3 md:p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${currentFactor === id ? factorsData[id].border + " " + factorsData[id].bg : "border-slate-800 bg-slate-900 opacity-50 hover:opacity-100"}`}
            >
              <div className={currentFactor === id ? factorsData[id].text : "text-slate-500"}>
                {factorsData[id].icon}
              </div>
              <span className={`font-bold text-xs md:text-lg ${currentFactor === id ? "text-white" : "text-slate-500"}`}>
                {factorsData[id].title}
              </span>
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
          
          <div className="flex bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            {[
              { id: 1, title: "شرح", icon: <BookOpen className="w-4 h-4" /> },
              { id: 2, title: "تجربة", icon: <FlaskConical className="w-4 h-4" /> },
              { id: 3, title: "اختبار", icon: <HelpCircle className="w-4 h-4" /> },
              { id: 4, title: "تطبيقات", icon: <Lightbulb className="w-4 h-4" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 flex items-center justify-center gap-2 text-xs md:text-sm font-bold transition-all ${activeTab === tab.id ? currentData.text + " border-b-2 " + currentData.border : "text-slate-500 hover:text-slate-300"}`}
              >
                {tab.icon} {tab.title}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-10 min-h-[420px]">
            {/* 2. Experiment Tab */}
            {activeTab === 2 && (
              <div className="animate-in fade-in duration-500">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-bold text-slate-500 text-sm">إعدادات المتغيرات:</h3>
                    {currentData.expSettings.map((label, idx) => (
                      <button 
                        key={idx}
                        onClick={() => { setSetting(idx + 1); resetExp(); }}
                        className={`w-full p-4 rounded-xl border-2 text-right transition-all font-bold ${setting === idx + 1 ? currentData.border + " " + currentData.bg + " " + currentData.text : "border-slate-800 hover:border-slate-700 text-slate-500"}`}
                      >
                        {label}
                      </button>
                    ))}
                    <div className="pt-6 space-y-3">
                      <button onClick={() => setIsRunning(true)} disabled={isRunning || progress >= 100} className={`w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 shadow-lg transition disabled:opacity-30 ${currentData.btn}`}>
                        <Play className="w-5 h-5" /> بدء التفاعل
                      </button>
                      <button onClick={resetExp} className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 text-slate-400 transition">
                        <RotateCcw className="w-4 h-4" /> إعادة تصفير
                      </button>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-2 bg-slate-950 rounded-3xl p-8 border border-slate-800 flex flex-col justify-between shadow-inner">
                    <div className="flex justify-between items-center mb-8">
                      <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800">
                        <span className="text-[10px] text-slate-500 block uppercase tracking-tighter">الزمن</span>
                        <span className={`text-3xl font-mono ${currentData.text}`}>{time.toFixed(1)}s</span>
                      </div>
                      <div className="flex-1 px-8">
                        <span className="text-[10px] text-slate-500 block mb-2 uppercase tracking-tighter">مستوى اكتمال التفاعل</span>
                        <div className="w-full h-4 bg-slate-900 rounded-full p-1 border border-slate-800">
                          <div className={`h-full rounded-full transition-all duration-100 ${currentData.btn.split(' ')[0]}`} style={{width: `${progress}%`}}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="h-44 flex items-center justify-center">
                       <div className="w-48 h-32 border-4 border-t-0 border-slate-700 rounded-b-3xl relative bg-slate-900/40 overflow-hidden shadow-xl flex items-center justify-center">
                          {/* Colored Liquid Progress */}
                          <div className={`absolute bottom-0 w-full opacity-20 transition-all ${currentData.btn.split(' ')[0]}`} style={{height: progress+'%'}}></div>
                          
                          {/* Visual for Factor 1: Temperature */}
                          {currentFactor === 1 && (
                            <div className="relative flex flex-col items-center">
                               {setting === 1 && <div className="text-4xl opacity-80 filter grayscale">🧊</div>}
                               {setting === 2 && <div className="text-4xl opacity-90">💧</div>}
                               {setting === 3 && <div className="text-4xl animate-pulse">🔥</div>}
                               {isRunning && progress < 100 && (
                                 <div className="absolute -top-10 flex gap-1">
                                    {[...Array(setting * 3)].map((_, i) => (
                                      <div key={i} className={`w-1 h-4 rounded-full bg-red-400/40 animate-bounce`} style={{animationDelay: (i * 0.2) + 's'}}></div>
                                    ))}
                                 </div>
                               )}
                            </div>
                          )}

                          {/* Visual for Factor 2: Surface Area */}
                          {currentFactor === 2 && !isRunning && progress === 0 && (
                            <div className="relative flex items-center justify-center">
                              {setting === 1 && <div className="w-20 h-20 bg-emerald-500 rounded-full border-2 border-emerald-300"></div>}
                              {setting === 2 && (
                                <div className="grid grid-cols-2 gap-1">
                                  {[...Array(4)].map((_,i)=><div key={i} className="w-9 h-9 bg-emerald-500 border border-emerald-300 rounded-sm"></div>)}
                                </div>
                              )}
                              {setting === 3 && (
                                <div className="grid grid-cols-5 gap-1">
                                  {[...Array(15)].map((_,i)=><div key={i} className="w-2 h-2 bg-emerald-400 rounded-full"></div>)}
                                </div>
                              )}
                            </div>
                          )}

                          {/* General Reaction Particles */}
                          {isRunning && progress < 100 && (
                            <div className="absolute inset-0 flex flex-wrap gap-1 p-3 items-center justify-center">
                              {[...Array(setting * 10)].map((_,i)=><div key={i} className={`w-2 h-2 rounded-full animate-ping ${currentData.text.replace('text', 'bg')}`} style={{animationDuration: (2 / setting) + 's'}}></div>)}
                            </div>
                          )}

                          {progress >= 100 && (
                            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
                               <CheckCircle2 className="w-12 h-12 text-green-500 animate-scale-in" />
                            </div>
                          )}
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* 1. Explanation Tab */}
            {activeTab === 1 && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <h2 className={`text-2xl font-bold mb-6 ${currentData.text}`}>أثر {currentData.title}</h2>
                <div className="flex flex-col lg:flex-row gap-10 items-center">
                  <div className="flex-1 space-y-4 text-lg text-slate-300">
                    <p className="leading-relaxed">{currentData.explanation}</p>
                    <div className={`p-5 rounded-2xl ${currentData.bg} border-r-4 ${currentData.border} text-sm md:text-base`}>
                      <span className="font-bold block mb-1 uppercase tracking-wider text-xs">مبدأ نظرية التصادم:</span>
                      تؤدي زيادة {currentData.title} إلى زيادة احتمالية وطاقة التصادمات بين الدقائق المتفاعلة، مما يسرع من تكوين النواتج.
                    </div>
                  </div>
                  <div className="flex-1 bg-slate-950 p-8 rounded-3xl border border-slate-800 w-full flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 mb-4 tracking-widest uppercase">محاكاة حركية الجزيئات</span>
                    {currentFactor === 1 && (
                      <div className="flex gap-4">
                        <div className="flex flex-col items-center gap-2">
                           <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-xs border border-blue-500/40">بارد</div>
                           <div className="h-10 w-1 bg-slate-800 rounded-full relative overflow-hidden"><div className="absolute bottom-0 w-full bg-blue-500 h-1/4"></div></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                           <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center text-xs border border-orange-500/40">دافئ</div>
                           <div className="h-10 w-1 bg-slate-800 rounded-full relative overflow-hidden"><div className="absolute bottom-0 w-full bg-orange-500 h-2/4"></div></div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                           <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-xs border border-red-500/40 font-bold">ساخن</div>
                           <div className="h-10 w-1 bg-slate-800 rounded-full relative overflow-hidden"><div className="absolute bottom-0 w-full bg-red-500 h-full animate-pulse"></div></div>
                        </div>
                      </div>
                    )}
                    {currentFactor === 2 && <div className="grid grid-cols-5 gap-1">{[...Array(25)].map((_,i)=><div key={i} className="w-4 h-4 bg-emerald-500/80 rounded shadow-[0_0_5px_emerald]"></div>)}</div>}
                    {currentFactor === 3 && <div className="relative w-32 h-32 bg-indigo-500/10 rounded-full border border-indigo-500/20">{[...Array(20)].map((_,i)=><div key={i} className="absolute w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{top: Math.random()*80+'%', left: Math.random()*80+'%'}}></div>)}</div>}
                  </div>
                </div>
              </div>
            )}

            {/* 3. Quiz Tab */}
            {activeTab === 3 && (
              <div className="max-w-xl mx-auto animate-in fade-in duration-500">
                {!showResult ? (
                  <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl">
                    <div className="flex justify-center mb-6">
                       <span className={`px-4 py-1 rounded-full text-xs font-bold ${currentData.bg} ${currentData.text}`}>سؤال {quizIndex + 1} من {currentData.questions.length}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-8 text-center text-white leading-relaxed">{currentData.questions[quizIndex].q}</h3>
                    <div className="space-y-3">
                      {currentData.questions[quizIndex].options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleAnswer(i)}
                          disabled={selectedAns !== null}
                          className={`w-full p-5 text-right rounded-2xl border-2 transition-all font-bold ${selectedAns === null ? "border-slate-800 hover:border-slate-600 hover:bg-slate-900" : i === currentData.questions[quizIndex].a ? "border-green-500 bg-green-950/40 text-green-400" : selectedAns === i ? "border-red-500 bg-red-950/40 text-red-400" : "opacity-20 border-slate-800"}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-12 bg-slate-950 rounded-3xl border border-slate-800">
                    <div className="text-7xl mb-6">🎯</div>
                    <h3 className="text-3xl font-black mb-2 text-white">نتيجة الاختبار</h3>
                    <p className="text-slate-400 mb-8 text-lg font-bold">لقد أحرزت {score} من {currentData.questions.length}</p>
                    <button onClick={() => {setShowResult(false); setQuizIndex(0); setScore(0); setSelectedAns(null);}} className={`px-12 py-4 rounded-2xl font-black text-white shadow-xl hover:scale-105 transition-transform ${currentData.btn}`}>إعادة المحاولة</button>
                  </div>
                )}
              </div>
            )}

            {/* 4. Applications Tab */}
            {activeTab === 4 && (
              <div className="grid md:grid-cols-2 gap-6 animate-in fade-in duration-500">
                {currentData.apps.map((app, i) => (
                  <div key={i} className="bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-slate-600 transition-all group">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${currentData.bg} ${currentData.text}`}>
                      {app.icon}
                    </div>
                    <div>
                      <h4 className="font-black text-xl mb-3 text-white">{app.title}</h4>
                      <p className="text-slate-400 leading-relaxed text-sm md:text-base">{app.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-8 flex justify-center opacity-40">
         <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
      </div>
    </div>
  );
};

export default App;

