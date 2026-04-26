"use client";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-blue-500/30">
      
      {/* 1. ARKA PLAN IŞIKLARI */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[130px] opacity-10"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[130px] opacity-10"></div>
      </div>

      {/* 2. ANA İÇERİK KATMANI */}
      <div className="relative z-10 p-8 md:p-24 max-w-5xl mx-auto">
        
        {/* Üst Bilgi */}
        <div className="flex items-center gap-2 text-blue-400 mb-8 font-mono">
          <span className="text-xl font-bold">{">_"}</span>
          <span className="text-sm tracking-widest uppercase">portfolio_v1.0.sys</span>
        </div>

        {/* Sade İsim Bölümü */}
        <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight">
          Mehmet Salih <br />
          <span className="font-bold text-blue-500">SAMRIOĞLU</span>
        </h1>

        <p className="text-slate-200 font-medium">
          Iğdır Üniversitesi yazılım Mühendisliği Öğrencisi. <br />
          Oyun geliştirme ve kod analizi konularına tutkulu,
          Unity ve C# öğrenmeye yeni başlayan yazılım mühendisi adayı.
          Indie oyun projeleri üzerinden temel gameplay mekanikleri,
          debugging ve basit optimizasyon çalışmaları yapmaya odaklanıyorum.
          Sistemli şekilde bug aramayı, logic hatalarını tespit etmeyi ve kodları anlamayı seviyorum.
          Takım içinde kod review ve QA süreçlerine katkı sağlamak için hızlı öğrenme yeteneğimi kullanmak istiyorum.
          <br />
          <br />
          <span className="text-slate-200 font-medium">
            
          </span>
        </p>

        {/* Butonlar ve Sosyal Medya (Şekilli Hali) */}
        <div className="flex flex-wrap items-center gap-6 mb-32">
          <a 
            href="#projeler" 
            className="bg-blue-600 hover:bg-blue-500 hover:scale-105 transition-all text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-blue-500/20 active:scale-95"
          >
            Projeleri İncele
          </a>
          
          <div className="flex gap-4 p-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl items-center font-mono text-[10px] font-bold">
            <a href="https://github.com/mehmetsalihsamrioglu" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:text-blue-400 transition-all">
              GH
            </a>
            <a href="https://linkedin.com/in/mehmetsalihsamrioglu" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:text-blue-400 transition-all">
              LN
            </a>
            <a 
              href="mailto:mehmet.salih.samrioglu@email.com" 
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:text-blue-400 transition-all"
            >
              ML
            </a>
          </div>
        </div>

        {/* 3. PROJELER BÖLÜMÜ (Temizlenmiş) */}
        <section id="projeler" className="pt-20 scroll-mt-20">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl font-bold">Projeler</h2>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>
          
          <div className="grid grid-cols-1 gap-8">
            <div className="border border-dashed border-slate-800 p-16 rounded-2xl text-center">
              <p className="text-slate-500 italic text-lg leading-relaxed">
                Yeni bağımsız oyun projesi geliştirme aşamasında... <br /> 
                <span className="text-sm text-slate-600 font-mono mt-2 block">v0.1.0 - Geliştirme Günlüğü Yakında</span>
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-slate-900 text-center text-slate-600 text-sm font-mono">
          <p>© 2026 Mehmet Salih Samrioğlu</p>
        </footer>

      </div>
    </main>
  );
}