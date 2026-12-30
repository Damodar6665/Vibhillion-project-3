import { useEffect } from 'react';

const STEPS = [
  {
    num: '1',
    accent: 'bg-[#0F5243]',
    tint: 'bg-[#DDF3EC] border-teal-200/80',
    title: 'Learn — Chapter Notes',
    desc: 'Open your class (6–12) and pick any subject. Read concise, textbook-aligned notes with key definitions and exam terms highlighted for fast revision.',
  },
  {
    num: '2',
    accent: 'bg-[#1AA6A0]',
    tint: 'bg-[#D6EFF0] border-cyan-200/80',
    title: 'See — Interactive 3D Models',
    desc: 'Drag to rotate 360°, scroll or pinch to zoom, and tap parts to highlight them. Inspect the animated Human Heart, Animal Cell, Molecules, Projectiles, Geometry Solids, and Earth Globe.',
  },
  {
    num: '3',
    accent: 'bg-[#FF5E1A]',
    tint: 'bg-[#FFF3E8] border-orange-200/80',
    title: 'Do — Virtual Practicals',
    desc: 'Follow structured lab aims, apparatus lists, step-by-step procedures, and observation tables safely on a classroom projector, smart board, or laptop.',
  },
  {
    num: '4',
    accent: 'bg-[#12304F]',
    tint: 'bg-[#DCE6F2] border-slate-300/80',
    title: 'Test — Chapter MCQs',
    desc: 'Practice topic-wise multiple-choice quizzes with instant green/red feedback and short explanations so every student builds confidence.',
  },
];

const SUBJECTS = [
  {
    name: 'Biology',
    classes: 'Classes 6–12',
    dot: 'bg-[#0F5243]',
    bg: 'bg-[#EAF7F2] border-teal-200/80',
    topics: 'Human Heart (72 BPM cardiac motion), Animal & Plant Cell organelles (Nucleus, Mitochondria, ER, Golgi, Vacuole), Cell Membrane, Digestive System, and Life Processes.',
  },
  {
    name: 'Chemistry',
    classes: 'Classes 8–12',
    dot: 'bg-[#1AA6A0]',
    bg: 'bg-[#E6F6F7] border-cyan-200/80',
    topics: 'Atomic structure (protons, neutrons, electrons), 3D molecular shapes — Water (H₂O, 104.5° bent), Methane (CH₄, 109.5° tetrahedral), CO₂ (180° linear), ball-and-stick & space-fill views.',
  },
  {
    name: 'Physics',
    classes: 'Classes 8–12',
    dot: 'bg-[#FF5E1A]',
    bg: 'bg-[#FFF7ED] border-orange-200/80',
    topics: 'Projectile Motion simulator comparing 30°, 45°, and 60° launch angles, complementary range proof, maximum height, time of flight, force, energy, and optics.',
  },
  {
    name: 'Math Lab',
    classes: 'Classes 6–10',
    dot: 'bg-[#12304F]',
    bg: 'bg-[#EEF2F7] border-slate-200',
    topics: 'Interactive 3D solid geometry — Cube, Cylinder, Cone, Sphere, and Pyramid with Solid & Wireframe toggles to visualize faces, edges, vertices, surface area, and volume.',
  },
  {
    name: 'Geography',
    classes: 'Classes 6–10',
    dot: 'bg-[#09533E]',
    bg: 'bg-[#ECFDF5] border-emerald-200/80',
    topics: 'Tilted 3D Earth Globe (23.5° axial tilt) highlighting the Equator, Tropic of Cancer, Tropic of Capricorn, Prime Meridian, India location, seasons, and time zones.',
  },
];

const FORMULAS = [
  ['Speed / Velocity', 'v = d / t', 'Distance per unit time (m/s)'],
  ["Newton's Second Law", 'F = m × a', 'Force = mass × acceleration (N)'],
  ['Projectile Range', 'R = (u² sin 2θ) / g', 'Maximum range at θ = 45°'],
  ['Max Height', 'H = (u² sin² θ) / (2g)', 'Peak vertical height reached'],
  ["Ohm's Law", 'V = I × R', 'Voltage = current × resistance'],
  ['Density', 'ρ = m / V', 'Mass per unit volume (kg/m³)'],
  ['Kinetic Energy', 'KE = ½ m v²', 'Energy of a moving body (J)'],
  ['Cylinder Volume', 'V = π r² h', 'Base circle area × height'],
  ['Cone Volume', 'V = ⅓ π r² h', 'One-third of same cylinder'],
  ['Sphere Volume', 'V = ⁴⁄₃ π r³', 'Total 3D space inside sphere'],
];

const PRACTICAL_STEPS = [
  { n: '01', t: 'Read the Aim & Apparatus', d: 'Understand what scientific principle you are testing and which 3D components or lab tools are involved.' },
  { n: '02', t: 'Explore the 3D Model First', d: 'Rotate it 360°, zoom into fine details, and use Cut Open or Wireframe views to understand inner structure.' },
  { n: '03', t: 'Perform Each Step in Order', d: 'Compare launch angles (30° / 45° / 60°), switch molecular views, or highlight specific cell organelles one by one.' },
  { n: '04', t: 'Record Observations Carefully', d: 'Enter readings, shapes, and angle comparisons neatly into your observation table or lab record book.' },
  { n: '05', t: 'Write Conclusion & Take Quiz', d: 'Summarize the key rule in one sentence, then answer the Chapter MCQs to verify complete understanding.' },
];

const QUIZ = [
  ['Q1. Which organelle is called the powerhouse of the cell?', 'A) Nucleus   ·   B) Mitochondria   ·   C) Vacuole   ·   D) Golgi body'],
  ['Q2. At which launch angle is horizontal projectile range maximum?', 'A) 30°   ·   B) 45°   ·   C) 60°   ·   D) 90°'],
  ['Q3. What is the molecular shape of a water (H₂O) molecule?', 'A) Linear   ·   B) Bent (104.5°)   ·   C) Square planar   ·   D) Ring'],
  ['Q4. What is the axial tilt of the Earth responsible for seasons?', 'A) 0°   ·   B) 15°   ·   C) 23.5°   ·   D) 45°'],
  ['Q5. How many cones equal the volume of a cylinder (same r and h)?', 'A) 2   ·   B) 3   ·   C) 4   ·   D) 6'],
];

function PageFooter({ page, total }) {
  return (
    <div className="mt-auto pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-500">
      <span>© Vibhi Smart Lab 2027 · A VibhillionAI product · Science Lab Guide</span>
      <span className="text-[#0F5243] font-bold">Page {page} of {total}</span>
    </div>
  );
}

export default function ScienceGuidePage({ isOpen, onBack, onOpenDemo }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onBack]);

  if (!isOpen) return null;

  return (
    <div className="guide-page-shell min-h-screen flex flex-col bg-slate-200/75 text-[#1E293B]">
      {/* Sticky Top Toolbar (hidden when printing to PDF) */}
      <header className="print:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F5243] font-bold text-[13px] transition-colors cursor-pointer shrink-0"
            >
              <span>←</span>
              <span>Back to Home</span>
            </button>
            <div className="min-w-0 hidden sm:block">
              <div className="flex items-center gap-2">
                <h1 className="text-[15.5px] font-extrabold text-slate-800 truncate">Vibhi Smart Lab — Science Guide</h1>
                <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0F5243] text-[10.5px] font-bold shrink-0">3 Pages</span>
              </div>
              <p className="text-[11.5px] font-medium text-slate-500 truncate">Document preview · Ready for Print / Save as PDF</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F5243] hover:bg-[#09533E] text-white font-bold text-xs cursor-pointer transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6v-8z" /></svg>
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF5E1A] hover:bg-[#EA580C] text-white font-bold text-xs shadow-orange-glow cursor-pointer transition-all"
            >
              <span>▶</span>
              <span>Watch our demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* PDF-Style Document Sheets */}
      <main className="guide-doc-stack flex-1 w-full max-w-[860px] mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* PAGE 1: Cover & 4-Step Flow */}
        <article className="guide-pdf-sheet bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden flex flex-col min-h-[1040px]">
          {/* Banner */}
          <div className="premium-gradient text-white px-7 sm:px-10 py-9 border-b-[6px] border-[#FF5E1A] relative overflow-hidden">
            <div className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="relative z-10 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF5E1A] text-white font-extrabold text-lg flex items-center justify-center shadow-md">VS</div>
                <div>
                  <div className="text-[18px] font-extrabold leading-tight">Vibhi Smart Lab</div>
                  <div className="text-[11.5px] font-semibold text-emerald-200">By VibhillionAI · NCERT &amp; SCERT Aligned</div>
                </div>
              </div>
              <div>
                <div className="text-[11.5px] uppercase tracking-[0.14em] font-bold text-amber-200 mb-1.5">Student &amp; Classroom Handbook</div>
                <h2 className="text-[30px] sm:text-[38px] font-extrabold leading-[1.1] tracking-tight">How Our 3D Science Lab Works</h2>
                <p className="text-[14px] sm:text-[15px] text-emerald-100/95 font-medium mt-2 max-w-[560px]">
                  A complete guide to interactive 3D models, virtual practicals, concise chapter notes, and MCQs for Classes 6 to 12.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
                {['Biology', 'Chemistry', 'Physics', 'Math Lab', 'Geography', 'Telugu & English'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col px-7 sm:px-10 py-7 space-y-6">
            {/* Welcome box */}
            <div className="rounded-xl bg-[#F8FAFC] border border-teal-200/80 border-l-4 border-l-[#FF5E1A] p-5">
              <h3 className="text-[14.5px] font-extrabold text-[#0F5243]">Learn Science by Seeing, Rotating &amp; Doing</h3>
              <p className="text-[13px] text-slate-600 leading-relaxed mt-1.5">
                Vibhi Smart Lab turns flat textbook diagrams into hands-on 3D models right inside any web browser. Students can rotate organs and molecules 360°, test physics angles in real time, follow structured virtual practicals, and check their understanding with instant MCQs — on classroom projectors, smart boards, laptops, or home tablets.
              </p>
            </div>

            {/* 4-Step Flow */}
            <div className="space-y-3.5">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#0F5243]">From Textbook to Practical in Four Steps</h3>
                <div className="w-24 h-1 rounded-full bg-[#FF5E1A] mt-1.5" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STEPS.map((s) => (
                  <div key={s.num} className={`rounded-xl border p-4 space-y-2 ${s.tint}`}>
                    <div className="flex items-center gap-2.5">
                      <span className={`w-7 h-7 rounded-full text-white text-xs font-extrabold flex items-center justify-center shrink-0 ${s.accent}`}>{s.num}</span>
                      <h4 className="text-[14px] font-extrabold text-slate-800">{s.title}</h4>
                    </div>
                    <p className="text-[12.5px] text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Devices box */}
            <div className="rounded-xl bg-[#EAF7F2] border border-teal-200/80 p-5 space-y-3">
              <h3 className="text-[13.5px] font-extrabold text-[#0F5243]">Runs on What Your Classroom Already Has</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  ['Projector', 'Full-screen Present Mode'],
                  ['Smart Board', 'Touch rotate & pinch zoom'],
                  ['Laptop / PC', 'One login for all teachers'],
                  ['Tablet / Phone', 'Revise anywhere anytime'],
                ].map(([title, sub]) => (
                  <div key={title} className="bg-white rounded-lg border border-teal-100 px-3 py-2.5">
                    <div className="text-[12px] font-extrabold text-[#0F5243]">{title}</div>
                    <div className="text-[10.5px] text-slate-500 font-medium mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <PageFooter page={1} total={3} />
          </div>
        </article>

        {/* PAGE 2: Subjects & Quick Formula Sheet */}
        <article className="guide-pdf-sheet bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden flex flex-col min-h-[1040px]">
          <div className="bg-[#0F5243] text-white px-7 sm:px-10 py-4 border-b-4 border-[#FF5E1A] flex items-center justify-between gap-2">
            <div className="text-[15px] font-extrabold">Vibhi Smart Lab · Subjects &amp; Key Formula Sheet</div>
            <span className="text-[11px] font-bold text-emerald-200">Classes 6 to 12</span>
          </div>

          <div className="flex-1 flex flex-col px-7 sm:px-10 py-7 space-y-6">
            <div className="space-y-3">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#0F5243]">Five Core Science &amp; Math Lab Subjects</h3>
                <div className="w-24 h-1 rounded-full bg-[#FF5E1A] mt-1.5" />
              </div>
              <div className="space-y-2.5">
                {SUBJECTS.map((sub) => (
                  <div key={sub.name} className={`rounded-xl border p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center ${sub.bg}`}>
                    <div className="sm:col-span-3 flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${sub.dot}`} />
                      <div>
                        <div className="text-[13.5px] font-extrabold text-slate-800">{sub.name}</div>
                        <div className="text-[10.5px] font-bold text-[#0F5243]">{sub.classes}</div>
                      </div>
                    </div>
                    <p className="sm:col-span-9 text-[12px] text-slate-600 leading-relaxed">{sub.topics}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Formula table */}
            <div className="space-y-3">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#0F5243]">Quick Reference Formula Sheet</h3>
                <div className="w-24 h-1 rounded-full bg-[#FF5E1A] mt-1.5" />
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200">
                <table className="w-full text-left border-collapse text-[12px]">
                  <thead>
                    <tr className="bg-[#0F5243] text-white">
                      <th className="py-2.5 px-3.5 font-bold">Concept</th>
                      <th className="py-2.5 px-3.5 font-bold">Formula</th>
                      <th className="py-2.5 px-3.5 font-bold hidden sm:table-cell">Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FORMULAS.map(([concept, formula, meaning], i) => (
                      <tr key={concept} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                        <td className="py-2 px-3.5 font-bold text-slate-800 border-t border-slate-100">{concept}</td>
                        <td className="py-2 px-3.5 font-extrabold text-[#FF5E1A] border-t border-slate-100">{formula}</td>
                        <td className="py-2 px-3.5 text-slate-500 border-t border-slate-100 hidden sm:table-cell">{meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <PageFooter page={2} total={3} />
          </div>
        </article>

        {/* PAGE 3: Virtual Practicals, Study Tips & Starter Quiz */}
        <article className="guide-pdf-sheet bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden flex flex-col min-h-[1040px]">
          <div className="bg-[#0F5243] text-white px-7 sm:px-10 py-4 border-b-4 border-[#FF5E1A] flex items-center justify-between gap-2">
            <div className="text-[15px] font-extrabold">Vibhi Smart Lab · Practicals &amp; Starter Revision Quiz</div>
            <span className="text-[11px] font-bold text-emerald-200">Student Sheet</span>
          </div>

          <div className="flex-1 flex flex-col px-7 sm:px-10 py-7 space-y-6">
            {/* Practical checklist */}
            <div className="space-y-3">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#0F5243]">How to Complete a Virtual Practical</h3>
                <div className="w-24 h-1 rounded-full bg-[#FF5E1A] mt-1.5" />
              </div>
              <div className="space-y-2.5">
                {PRACTICAL_STEPS.map((st, idx) => (
                  <div key={st.n} className={`rounded-xl border border-slate-200 border-l-4 ${idx % 2 === 0 ? 'border-l-[#0F5243]' : 'border-l-[#FF5E1A]'} bg-white p-3.5 flex items-start gap-3`}>
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold shrink-0 ${idx % 2 === 0 ? 'bg-teal-50 text-[#0F5243]' : 'bg-orange-50 text-[#FF5E1A]'}`}>{st.n}</span>
                    <div>
                      <div className="text-[13px] font-extrabold text-slate-800">{st.t}</div>
                      <p className="text-[12px] text-slate-600 mt-0.5">{st.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Study tips */}
            <div className="rounded-xl bg-[#FFF7ED] border border-orange-200/80 p-5 space-y-2">
              <h3 className="text-[14.5px] font-extrabold text-[#FF5E1A]">Top Study Tips for Science Students</h3>
              <ul className="space-y-1.5 text-[12.5px] text-slate-700 list-disc pl-5">
                <li>Spend 5 minutes rotating the 3D model before memorizing labels — visual memory lasts far longer.</li>
                <li>In Chemistry, compare Water (bent, 104.5°) vs CO₂ (linear, 180°) to see how lone pairs shape molecules.</li>
                <li>In Physics, remember 30° and 60° are complementary angles and land at the exact same horizontal range.</li>
                <li>Use <strong>Present Mode</strong> on classroom projectors so back-row students can clearly see every detail.</li>
              </ul>
            </div>

            {/* Starter quiz */}
            <div className="space-y-3">
              <div>
                <h3 className="text-[18px] font-extrabold text-[#0F5243]">Quick Starter Quiz (Test Yourself)</h3>
                <div className="w-24 h-1 rounded-full bg-[#FF5E1A] mt-1.5" />
              </div>
              <div className="space-y-2">
                {QUIZ.map(([q, opts]) => (
                  <div key={q} className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5">
                    <div className="text-[12.5px] font-bold text-slate-800">{q}</div>
                    <div className="text-[11.5px] font-medium text-slate-500 mt-0.5">{opts}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-[#D1FAE5] border border-emerald-300/80 px-4 py-2.5 text-[11.5px] font-extrabold text-[#0F5243]">
                Answer Key: Q1 → B (Mitochondria) · Q2 → B (45°) · Q3 → B (Bent) · Q4 → C (23.5°) · Q5 → B (3 cones)
              </div>
            </div>

            <PageFooter page={3} total={3} />
          </div>
        </article>
      </main>
    </div>
  );
}
