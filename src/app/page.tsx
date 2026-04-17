import Navbar from "@/components/Navbar";
import Link from "next/link";

const features = [
  {
    title: "AI-Powered Extraction",
    desc: "Paste any English text and our AI extracts vocabulary categorized by CEFR level automatically.",
  },
  {
    title: "Smart Flashcards",
    desc: "Study with multiple modes — EN→VN, EN→EN, mixed — with IPA pronunciation and examples.",
  },
  {
    title: "Interactive Quizzes",
    desc: "Multiple choice, fill-in-the-blank, matching, and recall exercises to test your knowledge.",
  },
  {
    title: "Spaced Repetition",
    desc: "SM-2 algorithm ensures you review difficult words more frequently for optimal retention.",
  },
  {
    title: "Progress Analytics",
    desc: "Track accuracy rates, review history, identify weak words, and build learning streaks.",
  },
  {
    title: "Export & Backup",
    desc: "Export your flashcards as JSON, import from file, and backup all your learning progress.",
  },
];

const cefrLevels = [
  { level: "A1", label: "Beginner", words: "Basic greetings, numbers, colors" },
  { level: "A2", label: "Elementary", words: "Daily routines, shopping, travel" },
  { level: "B1", label: "Intermediate", words: "Opinions, experiences, plans" },
  { level: "B2", label: "Upper Int.", words: "Complex topics, abstract ideas" },
  { level: "C1", label: "Advanced", words: "Nuanced expression, academic" },
  { level: "C2", label: "Mastery", words: "Near-native fluency, idioms" },
];

const steps = [
  { num: "01", title: "Paste or Type", desc: "Input any English text — articles, essays, conversations, or individual words." },
  { num: "02", title: "AI Analyzes", desc: "AI extracts vocabulary, generates IPA, definitions, examples, and assigns CEFR levels." },
  { num: "03", title: "Study & Quiz", desc: "Study with flashcards in your preferred mode, then test yourself with quizzes." },
  { num: "04", title: "Track & Master", desc: "Spaced repetition schedules reviews. Track your progress and master every word." },
];

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* ─── Hero ─── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/40 to-[#0a0a0a] z-10" />

        <div className="relative z-20 max-w-[800px] mx-auto px-6 text-center">
          <p className="text-[#999] text-sm font-medium tracking-wide uppercase mb-6 animate-fade-in">
            AI-Powered Vocabulary Learning
          </p>

          <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-white leading-[1.1] tracking-[-3px] mb-6 animate-fade-in-up" style={{ animationFillMode: "backwards" }}>
            Master English
            <br />
            with Vocara
          </h1>

          <p className="text-[18px] text-[#999] leading-[1.5] max-w-[560px] mx-auto mb-10 animate-fade-in-up delay-200" style={{ animationFillMode: "backwards" }}>
            Transform any text into smart flashcards. AI extracts vocabulary by CEFR level, generates pronunciation, and schedules reviews.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300" style={{ animationFillMode: "backwards" }}>
            <Link
              href="/dashboard"
              className="px-8 py-3.5 text-[15px] font-semibold text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
            >
              Start Learning Free →
            </Link>
            <a
              href="#features"
              className="px-8 py-3.5 text-[15px] font-medium text-[#999] border border-[#333] rounded-full hover:text-white hover:border-[#555] transition-colors"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-20 flex items-center justify-center gap-12 animate-fade-in-up delay-500" style={{ animationFillMode: "backwards" }}>
            {[
              { value: "6", label: "CEFR Levels" },
              { value: "5+", label: "Quiz Modes" },
              { value: "∞", label: "Words" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-[#666] mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="py-[144px] px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm font-medium text-[#666] tracking-wide uppercase mb-4">Features</p>
            <h2 className="text-[48px] font-bold text-white leading-[1.1] tracking-[-2px]">
              Everything you need to
              <br />
              master vocabulary
            </h2>
            <p className="text-[18px] text-[#999] mt-6 max-w-[560px] mx-auto leading-[1.5]">
              From AI-powered extraction to spaced repetition, Vocara is a complete vocabulary learning system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="expo-card p-8 hover:-translate-y-[2px] transition-all"
              >
                <h3 className="text-[17px] font-semibold text-white mb-2.5 tracking-[-0.25px]">{f.title}</h3>
                <p className="text-[15px] text-[#999] leading-[1.5]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it Works ─── */}
      <section id="how-it-works" className="py-[144px] px-6 bg-[#111]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm font-medium text-[#666] tracking-wide uppercase mb-4">How it works</p>
            <h2 className="text-[48px] font-bold text-white leading-[1.1] tracking-[-2px]">
              4 simple steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.num}>
                <div className="text-[48px] font-bold text-[#222] mb-4 tracking-[-2px]">{s.num}</div>
                <h3 className="text-[17px] font-semibold text-white mb-2 tracking-[-0.25px]">{s.title}</h3>
                <p className="text-[15px] text-[#999] leading-[1.5]">{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block mt-6 h-px bg-[#222] w-full" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CEFR Levels ─── */}
      <section id="levels" className="py-[144px] px-6">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm font-medium text-[#666] tracking-wide uppercase mb-4">CEFR Levels</p>
            <h2 className="text-[48px] font-bold text-white leading-[1.1] tracking-[-2px]">
              Learn at your level
            </h2>
            <p className="text-[18px] text-[#999] mt-6 max-w-[560px] mx-auto leading-[1.5]">
              Vocabulary is categorized by the Common European Framework of Reference.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {cefrLevels.map((c) => (
              <div
                key={c.level}
                className="expo-card p-6 text-center hover:-translate-y-[2px] transition-all"
              >
                <div className={`cefr-${c.level.toLowerCase()} inline-flex items-center justify-center w-12 h-12 rounded-2xl text-lg font-bold mb-3 border`}>
                  {c.level}
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{c.label}</h3>
                <p className="text-xs text-[#666] leading-relaxed">{c.words}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-[144px] px-6 bg-[#111]">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-[48px] font-bold text-white leading-[1.1] tracking-[-2px] mb-6">
            Ready to expand
            <br />
            your vocabulary?
          </h2>
          <p className="text-[18px] text-[#999] mb-10 leading-[1.5]">
            Start for free. No account needed. Your data stays in your browser.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-10 py-4 text-[16px] font-semibold text-black bg-white rounded-full hover:bg-[#e0e0e0] transition-colors"
          >
            Launch Vocara →
          </Link>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-8 px-6 border-t border-[#222]">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm font-semibold text-white">Vocara</span>
          <p className="text-sm text-[#666]">
            © {new Date().getFullYear()} SkidX Limited Corp. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Features", "How it Works", "Levels"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="text-xs text-[#666] hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
