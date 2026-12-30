import { useEffect, useRef, useState } from 'react';

function getInitials(name) {
  const clean = (name || 'SV').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

function getSlug(name) {
  return (name || 'srividya').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 22) || 'srividya';
}

function SheetFooter({ page, total }) {
  return (
    <div className="mt-auto pt-4 border-t border-dashed border-slate-300 flex items-center justify-between text-[11px] font-semibold text-slate-500">
      <span>Official School Branding Kit · © Vibhi Smart Lab 2027</span>
      <span className="px-2.5 py-0.5 rounded-full bg-[#EAF7F2] text-[#0F5243] font-bold">Sheet {page} / {total}</span>
    </div>
  );
}

export default function SchoolBrandingGuidePage({ isOpen, onBack, onOpenDemo, onOpenSetup }) {
  const fileRef = useRef(null);
  const [schoolName, setSchoolName] = useState('Sri Vidya High School');
  const [town, setTown] = useState('Guntur, AP');
  const [board, setBoard] = useState('AP SCERT');
  const [medium, setMedium] = useState('English & Telugu');
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onBack]);

  const handleLogoPick = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogoUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  const displayName = schoolName.trim() || 'Your School Name';
  const slug = getSlug(displayName);
  const initials = getInitials(displayName);

  const LogoBadge = ({ size = 'md' }) => {
    const dim = size === 'lg' ? 'w-14 h-14 text-xl rounded-2xl' : size === 'sm' ? 'w-7 h-7 text-[10px] rounded-full' : 'w-11 h-11 text-sm rounded-xl';
    if (logoUrl) {
      return <img src={logoUrl} alt={`${displayName} logo`} className={`${dim} object-cover border border-slate-200 bg-white shrink-0`} />;
    }
    return <div className={`${dim} bg-[#0F5243] text-white font-extrabold flex items-center justify-center shrink-0`}>{initials}</div>;
  };

  return (
    <div className="guide-page-shell min-h-screen flex flex-col bg-[#E7F0EC] text-[#1E293B]">
      {/* Distinct Compact Emerald-Accent Top Bar */}
      <header className="print:hidden sticky top-0 z-30 bg-[#0F5243] text-white shadow-md">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-colors cursor-pointer shrink-0"
            >
              <span>←</span>
              <span>Home</span>
            </button>
            <div className="min-w-0 hidden sm:block">
              <div className="text-[14.5px] font-extrabold truncate">School Branding Kit &amp; Letterhead</div>
              <div className="text-[11px] text-emerald-200 font-medium truncate">Interactive PDF sheet · Type your school details to preview &amp; print</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSetup}
              className="px-3 py-1.5 rounded-full bg-white text-[#0F5243] hover:bg-orange-50 hover:text-[#FF5E1A] font-bold text-xs cursor-pointer transition-colors"
            >
              Open Live Portal Setup
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF5E1A] hover:bg-[#EA580C] text-white font-bold text-xs shadow-orange-glow cursor-pointer transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6v-8z" /></svg>
              <span>Download / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-3 py-1.5 rounded-full border border-white/30 hover:bg-white/10 text-white font-bold text-xs cursor-pointer transition-colors"
            >
              Demo ↗
            </button>
          </div>
        </div>
      </header>

      <main className="guide-doc-stack flex-1 w-full max-w-[860px] mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Interactive Quick-Edit Bar (hidden on print) */}
        <section className="print:hidden bg-white rounded-2xl border border-teal-200/80 shadow-sm p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-[12.5px] font-extrabold text-[#0F5243]">Customize this PDF sheet live before printing</div>
            <div className="flex items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleLogoPick(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0F5243] font-bold text-[11.5px] cursor-pointer transition-colors"
              >
                {logoUrl ? 'Change Logo' : '+ Upload Logo'}
              </button>
              {logoUrl && (
                <button
                  type="button"
                  onClick={() => setLogoUrl('')}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-600 font-bold text-[11.5px] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="School Name"
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#FF5E1A] focus:ring-2 focus:ring-orange-100"
            />
            <input
              type="text"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              placeholder="City / District"
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#FF5E1A] focus:ring-2 focus:ring-orange-100"
            />
            <select
              value={board}
              onChange={(e) => setBoard(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#FF5E1A]"
            >
              <option value="AP SCERT">AP SCERT</option>
              <option value="TS SCERT">TS SCERT</option>
              <option value="CBSE / NCERT">CBSE / NCERT</option>
              <option value="ICSE">ICSE</option>
              <option value="State Board">State Board</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
            <span className="font-bold text-slate-400">Medium:</span>
            {['English & Telugu', 'English Medium', 'Telugu Medium'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMedium(m)}
                className={`px-2.5 py-1 rounded-full font-bold cursor-pointer transition-all ${medium === m ? 'bg-[#0F5243] text-white' : 'bg-slate-100 text-slate-600 hover:bg-teal-50'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        {/* SHEET 1: White Split-Header Branding Kit & Before/After Mockup */}
        <article className="guide-pdf-sheet bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden flex flex-col min-h-[1040px]">
          {/* Distinct White Split Header with Left Dual Ribbon */}
          <div className="flex border-b border-slate-200">
            <div className="w-3 bg-gradient-to-b from-[#0F5243] via-[#1AA6A0] to-[#FF5E1A] shrink-0" />
            <div className="flex-1 px-7 sm:px-9 py-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <LogoBadge size="lg" />
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#FF5E1A]">Partner Branding Kit</div>
                  <h2 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900 leading-tight truncate">{displayName}</h2>
                  <p className="text-[12.5px] font-medium text-slate-500">{town || 'Campus Location'} · {board} · {medium}</p>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EAF7F2] text-[#0F5243] text-[11px] font-extrabold border border-teal-200/70">Ref: VSL-{initials}-KIT</span>
                <div className="text-[11px] font-semibold text-slate-400 mt-1">Powered by VibhillionAI</div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col px-7 sm:px-9 py-7 space-y-6">
            {/* Official Letterhead Welcome Block */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5E1A]" />
                <span className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#0F5243]">Custom School Portal Identity</span>
              </div>
              <h3 className="text-[18px] font-extrabold text-slate-800">Your school&rsquo;s own digital 3D science lab — zero generic branding</h3>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                This kit demonstrates how <strong>{displayName}</strong> is presented to students, teachers, and parents across the web portal, smart boards, projectors, and revision links using your official crest and custom school subdomain.
              </p>
            </div>

            {/* Before vs After Comparison */}
            <div className="space-y-2.5">
              <div className="text-[13px] font-extrabold text-slate-800">Before vs. After School Branding</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 opacity-85">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">Before · Generic</span>
                    <span className="text-[10px] font-bold text-slate-400">No identity</span>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5">
                    <div className="px-3 py-1 rounded-full bg-slate-100 text-[11px] font-mono text-slate-400 truncate">demo.vibhismartlab.com</div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-slate-300 text-slate-600 text-xs font-extrabold flex items-center justify-center">3D</div>
                      <div>
                        <div className="text-[12.5px] font-bold text-slate-500">Default Science Lab</div>
                        <div className="text-[10.5px] text-slate-400">Generic Syllabus</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border-2 border-[#0F5243] bg-[#EAF7F2]/60 p-4 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F5243]">After · Branded for You</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FF5E1A] text-white text-[9.5px] font-bold">Live Preview</span>
                  </div>
                  <div className="bg-white rounded-xl border border-teal-200 p-3 space-y-2.5">
                    <div className="px-3 py-1 rounded-full bg-[#EAF7F2] text-[11px] font-mono text-[#0F5243] font-bold truncate">{slug}.vibhismartlab.com</div>
                    <div className="flex items-center gap-2.5">
                      <LogoBadge size="md" />
                      <div className="min-w-0">
                        <div className="text-[13px] font-extrabold text-slate-800 truncate">{displayName}</div>
                        <div className="text-[10.5px] font-semibold text-[#0F5243]">{board} · {medium}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Branded Touchpoint Mockups */}
            <div className="space-y-2.5">
              <div className="text-[13px] font-extrabold text-slate-800">Three Places Students See Your School Emblem</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-xl border border-slate-200 p-3.5 space-y-2.5 bg-white">
                  <div className="text-[11px] font-extrabold text-[#0F5243] uppercase tracking-wide">1. Browser Header</div>
                  <div className="rounded-lg bg-slate-100 px-2.5 py-2 flex items-center gap-1.5 border border-slate-200">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="ml-1 text-[9.5px] font-semibold text-slate-500 truncate">{slug}.vibhismartlab.com</span>
                  </div>
                  <p className="text-[11.5px] text-slate-500">Clean private URL shared with students and parents.</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 space-y-2.5 bg-white">
                  <div className="text-[11px] font-extrabold text-[#FF5E1A] uppercase tracking-wide">2. Projector Corner</div>
                  <div className="rounded-lg bg-[#0B2B26] p-3 flex items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-white text-[#0F5243] text-[10px] font-bold max-w-full">
                      <LogoBadge size="sm" />
                      <span className="truncate">{displayName}</span>
                    </div>
                  </div>
                  <p className="text-[11.5px] text-slate-500">Pinned neatly during full-screen Present Mode lessons.</p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 space-y-2.5 bg-white">
                  <div className="text-[11px] font-extrabold text-[#12304F] uppercase tracking-wide">3. Shareable Link</div>
                  <div className="rounded-lg bg-orange-50 border border-orange-200/80 px-2.5 py-2 text-[10px] font-mono text-[#EA580C] break-all">
                    ?school={encodeURIComponent(slug)}&amp;board={encodeURIComponent(board)}
                  </div>
                  <p className="text-[11.5px] text-slate-500">Opens straight to your branded lab with one click.</p>
                </div>
              </div>
            </div>

            <SheetFooter page={1} total={2} />
          </div>
        </article>

        {/* SHEET 2: Print-Ready Classroom Access Cards & School Summary */}
        <article className="guide-pdf-sheet bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden flex flex-col min-h-[1040px]">
          <div className="flex border-b border-slate-200">
            <div className="w-3 bg-gradient-to-b from-[#FF5E1A] to-[#0F5243] shrink-0" />
            <div className="flex-1 px-7 sm:px-9 py-5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#FF5E1A]">Print-Ready Classroom Pack</div>
                <h2 className="text-[20px] font-extrabold text-slate-900">School Configuration &amp; Access Cards</h2>
              </div>
              <LogoBadge size="md" />
            </div>
          </div>

          <div className="flex-1 flex flex-col px-7 sm:px-9 py-7 space-y-6">
            {/* School Profile Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                ['School Name', displayName],
                ['Campus / District', town || '—'],
                ['Syllabus Board', board],
                ['Teaching Medium', medium],
                ['Portal Subdomain', `${slug}.vibhismartlab.com`],
                ['License Type', 'Annual school license'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-3 min-w-0">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{k}</div>
                  <div className="text-[12.5px] font-extrabold text-slate-800 truncate mt-1" title={v}>{v}</div>
                </div>
              ))}
            </div>

            {/* 2 Cut-out Classroom Cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-extrabold text-[#0F5243]">Cut-Out Lab &amp; Classroom Cards</h3>
                <span className="text-[11px] font-semibold text-slate-400">Pin in your smart classroom or computer lab</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border-2 border-dashed border-teal-300 bg-[#F3FBF8] p-5 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <LogoBadge size="md" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-[#0F5243] truncate">{displayName}</div>
                      <div className="text-[10.5px] font-bold text-[#FF5E1A]">Science Lab Access Card</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-teal-100 px-3 py-2 text-[11px] font-mono text-[#0F5243] font-bold break-all">
                    https://{slug}.vibhismartlab.com
                  </div>
                  <ul className="text-[11px] text-slate-600 space-y-1 font-medium">
                    <li>• Open in Chrome or Edge on smart board / PC</li>
                    <li>• Click any subject tab to rotate 3D models</li>
                    <li>• Press <strong>Present Mode</strong> for full-screen display</li>
                  </ul>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-orange-300 bg-[#FFF7ED] p-5 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-11 h-11 rounded-xl bg-[#FF5E1A] text-white font-extrabold text-sm flex items-center justify-center shrink-0">VS</div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-slate-800">Teacher Quick-Start</div>
                      <div className="text-[10.5px] font-bold text-[#0F5243]">{board} · {medium}</div>
                    </div>
                  </div>
                  <ol className="text-[11px] text-slate-700 space-y-1.5 font-medium list-decimal pl-4">
                    <li>Open the branded link before class begins.</li>
                    <li>Select Class 6–12 from <strong>Explore by Class</strong>.</li>
                    <li>Choose Physics, Chemistry, Biology, Maths, or Geography.</li>
                    <li>Wrap up with the chapter MCQ quiz on screen.</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Sign-off & Support Strip */}
            <div className="rounded-2xl bg-[#0F5243] text-white p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[14px] font-extrabold">Ready to Activate Your School Portal?</div>
                <p className="text-[12px] text-emerald-100/90 max-w-md">
                  Approve the school name and logo above, and your dedicated VibhillionAI lab link will be provisioned with full Classes 6–12 access.
                </p>
              </div>
              <div className="bg-white/10 border border-white/25 rounded-xl px-4 py-2.5 text-center shrink-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">Verification Line</div>
                <div className="text-[12px] font-extrabold text-white mt-1">Principal / Lab Head Sign</div>
                <div className="w-36 border-b border-white/50 mt-5" />
              </div>
            </div>

            <SheetFooter page={2} total={2} />
          </div>
        </article>
      </main>
    </div>
  );
}
