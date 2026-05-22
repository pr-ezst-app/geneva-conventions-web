import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/07fe3624-dc05-4f5b-b4af-5d6240d74d16/files/a251e21f-2aca-4242-abb3-457fe2df02bf.jpg";
const HISTORY_IMG = "https://cdn.ezst.app/projects/07fe3624-dc05-4f5b-b4af-5d6240d74d16/files/e7e18ce3-4fd6-4652-83bf-46edbbbbafee.jpg";
const CANADA_IMG = "https://cdn.ezst.app/projects/07fe3624-dc05-4f5b-b4af-5d6240d74d16/files/0467adf7-be64-4bfb-84d0-b790af5b00a8.jpg";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal, .reveal-left").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useCountUp(target: number, trigger: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

function StatCard({ value, label, suffix = "", trigger }: { value: number; label: string; suffix?: string; trigger: boolean }) {
  const count = useCountUp(value, trigger);
  return (
    <div className="text-center p-6">
      <div className="stat-number text-5xl md:text-6xl mb-2" style={{ color: "var(--red)", fontFamily: "Oswald", fontWeight: 700 }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs uppercase tracking-widest font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>
        {label}
      </div>
    </div>
  );
}

const timelineEvents = [
  { year: "1864", title: "The First Geneva Convention", desc: "Henry Dunant's witnessing of the Battle of Solferino (1859) inspired him to push for an international agreement. Switzerland hosted 12 nations who signed the first treaty to protect wounded soldiers on land and those caring for them.", icon: "HeartPulse" },
  { year: "1906", title: "Revision & Expansion", desc: "The convention was revised and expanded, strengthening protections for wounded soldiers and formally recognizing the Red Cross emblem as a symbol of neutral protection on the battlefield.", icon: "Shield" },
  { year: "1929", title: "Prisoners of War Recognized", desc: "A new convention extended protections to prisoners of war (POWs), requiring humane treatment, prohibition of torture, and access to basic necessities — a direct response to horrors seen in World War I.", icon: "Users" },
  { year: "1949", title: "The Modern Geneva Conventions", desc: "After World War II's unprecedented civilian suffering, 63 nations — including Canada — met in Geneva. Four comprehensive conventions were adopted protecting soldiers, shipwrecked forces, POWs, and civilians for the first time.", icon: "Globe" },
  { year: "1977", title: "Additional Protocols", desc: "Two additional protocols addressed internal armed conflicts (civil wars) and guerrilla warfare, extending humanitarian protections to non-international conflicts and strengthening civilian protections.", icon: "FileText" },
  { year: "2005", title: "Third Additional Protocol", desc: "A third emblem — the Red Crystal — was introduced alongside the Red Cross and Red Crescent, ensuring inclusive global participation without religious or political connotations.", icon: "Diamond" },
];

const conventions = [
  { num: "I", color: "#C8102E", title: "Protection of Wounded Soldiers on Land", desc: "The First Convention protects soldiers who are wounded, sick, or no longer fighting on land battlefields. Medical personnel, field hospitals, and ambulances are declared neutral and must not be attacked.", rules: ["Wounded soldiers must receive care regardless of which side they fought on", "Medical personnel cannot be targeted or taken prisoner", "The Red Cross / Red Crescent symbol signals protected status", "No one may be killed or tortured once they are out of combat"], icon: "HeartPulse" },
  { num: "II", color: "#1a5276", title: "Protection of Wounded Forces at Sea", desc: "The Second Convention extends the same principles to naval warfare — protecting sailors, soldiers, and medical staff wounded at sea or shipwrecked during armed conflict.", rules: ["Shipwrecked soldiers must be rescued and cared for", "Hospital ships are protected from attack", "Medical crews on ships have neutral status", "Wounded sailors may not be abandoned at sea"], icon: "Ship" },
  { num: "III", color: "#1e6b45", title: "Treatment of Prisoners of War", desc: "The Third Convention establishes that prisoners of war (POWs) must be treated humanely. Captors cannot torture, humiliate, or execute prisoners under any circumstances.", rules: ["POWs must receive food, shelter, and medical care", "Torture, cruel treatment, and humiliation are prohibited", "Prisoners must be allowed to communicate with their families", "POWs cannot be used for propaganda or public display"], icon: "Users" },
  { num: "IV", color: "#7d3c98", title: "Protection of Civilians During Wartime", desc: "The Fourth Convention — the most significant expansion — protects civilians in conflict zones. This was a direct response to the mass targeting of civilians in World War II.", rules: ["Civilians cannot be deliberately targeted in attacks", "Hospitals, schools, and infrastructure are protected", "Collective punishment of civilian populations is forbidden", "Occupied populations retain basic rights under international law"], icon: "Home" },
];

function ConventionCard({ conv, index }: { conv: typeof conventions[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="reveal card-hover bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100" style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="p-1.5" style={{ background: conv.color }} />
      <div className="p-6 md:p-8">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${conv.color}18` }}>
            <Icon name={conv.icon} size={24} style={{ color: conv.color }} />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: conv.color }}>Convention {conv.num}</span>
            <h3 className="text-lg md:text-xl font-bold mt-1 leading-tight" style={{ color: "var(--charcoal)" }}>{conv.title}</h3>
          </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{conv.desc}</p>
        <button onClick={() => setOpen(!open)} className="flex items-center gap-2 text-sm font-semibold transition-colors" style={{ color: conv.color }}>
          <span>{open ? "Hide Key Rules" : "Show Key Rules"}</span>
          <Icon name={open ? "ChevronUp" : "ChevronDown"} size={16} />
        </button>
        <div className="accordion-content" style={{ maxHeight: open ? "400px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
          <ul className="mt-4 space-y-2">
            {conv.rules.map((rule, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold" style={{ background: conv.color }}>{i + 1}</span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const palestineStats = [
  { label: "Civilians killed (estimated)", value: "43,000+", bar: 88 },
  { label: "People displaced", value: "1.9 million+", bar: 95 },
  { label: "Hospitals damaged or destroyed", value: "30+", bar: 70 },
  { label: "Aid workers killed", value: "280+", bar: 60 },
];

const canadaFacts = [
  { title: "Geneva Conventions Act (1965)", desc: "Canada formally incorporated the Geneva Conventions into Canadian law, making violations criminal offences under domestic legislation.", icon: "Scale" },
  { title: "UN Peacekeeping Participation", desc: "Canada has participated in over 50 UN peacekeeping missions since 1956 — one of the longest records of any nation. Over 125,000 Canadians have served.", icon: "Globe" },
  { title: "Humanitarian Aid", desc: "Canada is among the top donors to UNICEF, UNHCR, and the ICRC, contributing hundreds of millions annually to humanitarian crises worldwide.", icon: "Heart" },
  { title: "1949 Geneva Negotiations", desc: "Canada was one of 63 delegations that attended the 1949 Diplomatic Conference in Geneva that produced the four modern conventions.", icon: "FileText" },
];

const controversies = [
  { title: "Selective Enforcement", desc: "Critics argue that international humanitarian law is unevenly applied — powerful nations face fewer consequences for violations than smaller states or non-state actors.", icon: "Scale", color: "#c8102e" },
  { title: "ICC Limitations", desc: "The International Criminal Court can only prosecute individuals when their home country refuses to act. Countries like the US, Russia, and China are not ICC members, limiting its reach.", icon: "Gavel", color: "#1a5276" },
  { title: "Netanyahu ICC Warrant (2024)", desc: "The ICC issued arrest warrants for Israeli PM Netanyahu and former Defence Minister Gallant for alleged war crimes in Gaza. This sparked major debate about accountability for democratic governments.", icon: "AlertTriangle", color: "#7d3c98" },
  { title: "Defining Proportionality", desc: "International law prohibits 'disproportionate' attacks on civilians, but defining proportionality in urban warfare remains deeply contested among legal scholars and militaries.", icon: "BarChart2", color: "#1e6b45" },
];

function TimelineItem({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const isEven = index % 2 === 0;
  return (
    <div className="reveal flex items-start mb-6 gap-4">
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center z-10" style={{ background: "var(--red)" }}>
          <Icon name={event.icon} size={18} color="white" />
        </div>
        {index < timelineEvents.length - 1 && <div className="w-0.5 h-8 mt-1" style={{ background: "linear-gradient(to bottom, var(--red), #ddd)" }} />}
      </div>
      <button onClick={() => setOpen(!open)} className="flex-1 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 text-left hover:shadow-md transition-shadow" style={{ marginTop: 4 }}>
        <div className="flex items-center justify-between mb-1">
          <span className="font-bold text-lg" style={{ fontFamily: "Oswald", color: "var(--red)" }}>{event.year}</span>
          <Icon name={open ? "ChevronUp" : "ChevronDown"} size={16} style={{ color: "var(--gray-mid)" }} />
        </div>
        <h4 className="font-bold text-sm mb-1" style={{ color: "var(--charcoal)", fontFamily: "Playfair Display" }}>{event.title}</h4>
        <div style={{ maxHeight: open ? "200px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
          <p className="text-xs text-gray-600 leading-relaxed pt-2">{event.desc}</p>
        </div>
        {!open && <p className="text-xs text-gray-400 mt-1 truncate">{event.desc.substring(0, 80)}...</p>}
      </button>
    </div>
  );
}

export default function Index() {
  const [activeSection, setActiveSection] = useState("home");
  const [statsVisible, setStatsVisible] = useState(false);
  const [activePalTab, setActivePalTab] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const sections = ["home", "history", "conventions", "palestine", "canada", "controversy"];
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { threshold: 0.25 }
    );
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "history", label: "History" },
    { id: "conventions", label: "Conventions" },
    { id: "palestine", label: "Palestine" },
    { id: "canada", label: "Canada" },
    { id: "controversy", label: "Controversy" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#fff" }}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100" style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-base font-bold" style={{ background: "var(--red)" }}>✚</div>
            <span className="font-bold text-sm tracking-wide hidden sm:block" style={{ fontFamily: "Oswald", color: "var(--charcoal)", letterSpacing: "0.1em" }}>GENEVA CONVENTIONS</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}
                className="nav-link text-xs font-bold tracking-widest uppercase transition-colors"
                style={{ color: activeSection === item.id ? "var(--red)" : "var(--charcoal)", borderBottom: activeSection === item.id ? "2px solid var(--red)" : "2px solid transparent", paddingBottom: "2px" }}>
                {item.label}
              </button>
            ))}
          </div>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name={mobileMenuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}
                className="text-left text-sm font-semibold uppercase tracking-wide py-2.5 border-b border-gray-50 last:border-0"
                style={{ color: activeSection === item.id ? "var(--red)" : "var(--charcoal)" }}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_IMG})`, filter: "brightness(0.28)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(26,26,26,0.9) 0%, rgba(200,16,46,0.25) 100%)" }} />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 text-white/60 text-xs uppercase tracking-widest mb-8 border border-white/15 rounded-full px-5 py-2" style={{ animationDelay: "0.1s" }}>
            <span style={{ color: "var(--red)" }}>✚</span>
            International Humanitarian Law · Grade 10 Education
          </div>
          <h1 className="text-white font-bold leading-tight mb-6 animate-hero-text"
            style={{ fontFamily: "Playfair Display", fontSize: "clamp(2.4rem, 6.5vw, 5.2rem)" }}>
            The Geneva<span style={{ color: "var(--red)" }}> Conventions:</span>
            <br /><em>Protecting Humanity</em>
            <br />During War
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-in" style={{ fontSize: "1.1rem", animationDelay: "0.4s" }}>
            Since 1864, international agreements have tried to limit the horrors of war. Learn how these laws protect soldiers, prisoners, civilians — and how they're tested in our world today.
          </p>
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            {[{ label: "Explore History", id: "history", primary: true }, { label: "The 4 Conventions", id: "conventions", primary: false }, { label: "Gaza Crisis", id: "palestine", primary: false }, { label: "Canada's Role", id: "canada", primary: false }].map((btn) => (
              <button key={btn.id} onClick={() => scrollTo(btn.id)}
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-105"
                style={{ background: btn.primary ? "var(--red)" : "rgba(255,255,255,0.1)", color: "white", border: btn.primary ? "none" : "1px solid rgba(255,255,255,0.25)" }}>
                {btn.label}
              </button>
            ))}
          </div>
          <div className="mt-16 animate-fade-in" style={{ animationDelay: "1s" }}>
            <button onClick={() => scrollTo("history")} className="text-white/40 hover:text-white/70 transition-colors animate-bounce">
              <Icon name="ChevronDown" size={28} />
            </button>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div ref={statsRef} className="py-10" style={{ background: "var(--charcoal)" }}>
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          <StatCard value={196} label="Countries bound by the conventions" suffix="+" trigger={statsVisible} />
          <StatCard value={160} label="Years of international humanitarian law" trigger={statsVisible} />
          <StatCard value={4} label="Core Geneva Conventions" trigger={statsVisible} />
          <StatCard value={50} label="UN peacekeeping missions joined by Canada" suffix="+" trigger={statsVisible} />
        </div>
      </div>

      {/* ── HISTORY ── */}
      <section id="history" className="py-24 px-6" style={{ background: "var(--gray-warm)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div className="reveal-left order-2 md:order-1">
              <div className="relative">
                <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--red)" }}>Origins & Evolution</p>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: "var(--charcoal)" }}>
                  A History of<br /><em>Protecting Lives</em>
                </h2>
                <div className="section-divider" />
                <p className="text-gray-600 leading-relaxed mb-5">
                  The story begins in 1859 on the battlefield of Solferino, Italy. A Swiss businessman named <strong>Henry Dunant</strong> witnessed 40,000 casualties with almost no medical help. Horrified, he wrote <em>A Memory of Solferino</em> and proposed an international agreement to protect the wounded. Five years later, the world changed forever.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Through revisions in 1906, 1929, and the landmark 1949 update after World War II, the conventions grew into the foundation of international humanitarian law — binding on nearly every nation on Earth.
                </p>
              </div>
            </div>
            <div className="reveal order-1 md:order-2">
              <img src={HISTORY_IMG} alt="Historical Red Cross medical aid" className="w-full h-80 object-cover rounded-2xl shadow-xl" />
              <div className="mt-4 p-4 bg-white rounded-xl border-l-4 shadow-sm" style={{ borderColor: "var(--red)" }}>
                <p className="text-sm text-gray-600 italic">"I was overcome with a burning desire to find a means of coping with this appalling situation." — <strong>Henry Dunant</strong>, witnessing the Battle of Solferino, 1859</p>
              </div>
            </div>
          </div>
          <div className="reveal">
            <h3 className="text-2xl font-bold mb-2 text-center" style={{ color: "var(--charcoal)" }}>Interactive Timeline: 1864 — Present</h3>
            <p className="text-center text-gray-400 text-sm mb-10">Click each event to read the full story</p>
            <div className="max-w-2xl mx-auto">
              {timelineEvents.map((event, i) => <TimelineItem key={event.year} event={event} index={i} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONVENTIONS ── */}
      <section id="conventions" className="py-24 px-6" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--red)" }}>The Four Agreements</p>
            <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--charcoal)" }}>
              The Four Geneva<br /><em>Conventions Explained</em>
            </h2>
            <div className="section-divider mx-auto" />
            <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed">
              The 1949 Geneva Conventions established four binding agreements that protect different groups of people during armed conflict. Together, they form the core of international humanitarian law.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {conventions.map((conv, i) => <ConventionCard key={conv.num} conv={conv} index={i} />)}
          </div>
          <div className="mt-12 reveal p-8 rounded-2xl text-white" style={{ background: "var(--charcoal)" }}>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "Playfair Display" }}>Why Do These Rules Matter?</h3>
                <p className="text-white/70 leading-relaxed text-sm">
                  Even in war, certain acts are <em>never</em> acceptable under international law. The Geneva Conventions don't prevent war — they try to make it more humane. Violations can be prosecuted as <strong style={{ color: "var(--red)" }}>war crimes</strong> in international courts. Understanding these rules matters for every global citizen.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {["Torture is always illegal", "Civilians cannot be targeted", "Medical staff are protected", "POWs have rights"].map((fact, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--red)" }}>
                      <Icon name="Check" size={11} color="white" />
                    </div>
                    <span className="text-white/80">{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PALESTINE ── */}
      <section id="palestine" className="py-24 px-6" style={{ background: "var(--gray-warm)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-12">
            <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--red)" }}>A Contemporary Case Study</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: "var(--charcoal)" }}>
              The Gaza Crisis &<br /><em>International Law</em>
            </h2>
            <div className="section-divider" />
            <p className="text-gray-600 max-w-3xl leading-relaxed text-sm">
              The conflict in Gaza beginning in October 2023 became one of the most intensely debated humanitarian law situations of our time. This section examines the crisis through the lens of the Geneva Conventions — presenting multiple perspectives to help you form your own informed view.
            </p>
          </div>
          <div className="reveal mb-8 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={18} style={{ color: "var(--red)", flexShrink: 0, marginTop: 2 }} />
              <p className="text-xs text-gray-600 leading-relaxed">
                <strong>Educational Context:</strong> This section presents factual information from international organizations including the UN, ICRC, and recognized humanitarian bodies. It is designed to encourage critical thinking about how international humanitarian law applies in real conflicts. Different perspectives are included to support informed classroom discussion.
              </p>
            </div>
          </div>
          <div className="reveal mb-6 flex flex-wrap gap-2">
            {["Humanitarian Crisis", "IHL Violations Debate", "ICC Accountability", "Displacement & Refugees"].map((tab, i) => (
              <button key={i} onClick={() => setActivePalTab(i)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ background: activePalTab === i ? "var(--red)" : "white", color: activePalTab === i ? "white" : "var(--charcoal)", border: activePalTab === i ? "none" : "1px solid #e5e7eb" }}>
                {tab}
              </button>
            ))}
          </div>

          <div className="reveal">
            {activePalTab === 0 && (
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-4" style={{ color: "var(--charcoal)", fontFamily: "Playfair Display" }}>Scale of Civilian Suffering</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">The conflict in Gaza produced one of the most severe humanitarian crises in recent history. The UN and international organizations documented widespread civilian casualties, destruction of infrastructure, and collapse of essential services.</p>
                  <div className="space-y-4">
                    {palestineStats.map((stat, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium text-gray-700">{stat.label}</span>
                          <span className="font-bold" style={{ color: "var(--red)" }}>{stat.value}</span>
                        </div>
                        <div className="h-2 rounded-full overflow-hidden" style={{ background: "#eee" }}>
                          <div className="h-full rounded-full" style={{ width: `${stat.bar}%`, background: "var(--red)", transition: "width 1.5s ease" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-4">Sources: UN OCHA, WHO, ICRC (2024)</p>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "Healthcare Collapse", desc: "Hospitals including Al-Shifa were rendered non-functional. The WHO reported severe shortages of medicine, medical staff, and power needed to keep patients alive.", icon: "Hospital" },
                    { title: "Food & Water Crisis", desc: "The UN warned of famine conditions by early 2024. Restrictions severely limited food, water, and humanitarian supplies — raising questions about compliance with IHL.", icon: "Droplets" },
                    { title: "Children in Conflict", desc: "UNICEF reported more children were killed in Gaza in the first weeks than in all global conflict zones combined in any single previous year.", icon: "Baby" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-xl p-5 shadow-sm flex gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(200,16,46,0.1)" }}>
                        <Icon name={item.icon} size={20} style={{ color: "var(--red)" }} />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm mb-1" style={{ color: "var(--charcoal)" }}>{item.title}</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activePalTab === 1 && (
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>IHL Compliance Debates</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">The conflict raised major legal debates among international lawyers, governments, and human rights organizations. The central question: were the laws of war being followed?</p>
                  <div className="space-y-4">
                    {[
                      { q: "Were civilians being directly targeted?", pro: "Human rights groups documented strikes on clearly civilian areas including markets, refugee camps, and UN-designated shelters.", con: "Israel argued military targets were embedded in civilian areas, making certain strikes legally justified under the principle of distinction." },
                      { q: "Was the blockade lawful under IHL?", pro: "UN experts argued the blockade of food, water, and medicine may violate Geneva Convention Article 23 and constitute collective punishment.", con: "Israel stated the blockade was a legitimate military tactic against Hamas, a designated terrorist organization controlling the territory." },
                    ].map((item, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                        <div className="p-3 font-semibold text-sm" style={{ background: "var(--gray-warm)" }}>{item.q}</div>
                        <div className="p-3 text-xs text-gray-600 border-b border-gray-100"><span className="font-bold" style={{ color: "var(--red)" }}>Critics argue:</span> {item.pro}</div>
                        <div className="p-3 text-xs text-gray-600"><span className="font-bold" style={{ color: "#1a5276" }}>Counter-argument:</span> {item.con}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>Hamas & IHL</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">Hamas launched the October 7, 2023 attack that killed approximately 1,200 Israelis — predominantly civilians — and took approximately 240 hostages. International law applies to all parties in a conflict.</p>
                  <div className="space-y-3">
                    {[
                      "The targeting of civilians violates IHL regardless of the attacker's goals",
                      "Taking hostages is prohibited under the Third and Fourth Geneva Conventions",
                      "The ICC also issued warrants for Hamas leaders for crimes against humanity",
                      "IHL applies equally to all parties — no side is exempt",
                    ].map((point, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-gray-700">
                        <Icon name="AlertCircle" size={15} style={{ color: "var(--red)", flexShrink: 0, marginTop: 2 }} />
                        {point}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl" style={{ background: "rgba(200,16,46,0.06)" }}>
                    <p className="text-xs text-gray-600 italic">"International humanitarian law is clear: attacks against civilians, taking hostages, and using civilians as shields are prohibited — by all parties." — <strong>ICRC</strong></p>
                  </div>
                </div>
              </div>
            )}

            {activePalTab === 2 && (
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>ICC Arrest Warrants (2024)</h3>
                  <div className="section-divider" />
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">In November 2024, the International Criminal Court (ICC) issued arrest warrants for:</p>
                  <div className="space-y-4 mb-6">
                    {[
                      { name: "Benjamin Netanyahu", role: "Prime Minister of Israel", charge: "Alleged war crimes including using starvation as a weapon of war and attacks on civilians in Gaza" },
                      { name: "Yoav Gallant", role: "Former Israeli Defence Minister", charge: "Alleged war crimes and crimes against humanity in connection with the Gaza conflict" },
                    ].map((person, i) => (
                      <div key={i} className="p-4 rounded-xl border border-gray-100">
                        <div className="font-bold text-sm" style={{ color: "var(--charcoal)" }}>{person.name}</div>
                        <div className="text-xs text-gray-500 mb-2">{person.role}</div>
                        <div className="text-xs text-gray-600">{person.charge}</div>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: "rgba(200,16,46,0.06)" }}>
                    <h4 className="font-bold text-sm mb-2" style={{ color: "var(--red)" }}>Historic Significance</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">This was the first time the ICC issued warrants for the leader of a democratic US-allied state — sparking global debates about accountability, sovereignty, and equal application of international law.</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>Global Reactions</h3>
                  <div className="space-y-4">
                    {[
                      { country: "United States", flag: "🇺🇸", response: "Strongly opposed the warrants; the US is not an ICC member and called the decision 'outrageous'", color: "#1a5276" },
                      { country: "European Union", flag: "🇪🇺", response: "Mixed responses — most EU states said they would be legally obligated to arrest Netanyahu if he visited", color: "#1e6b45" },
                      { country: "Global South Nations", flag: "🌍", response: "Many applauded the decision as evidence that international law can apply to powerful states", color: "#7d3c98" },
                      { country: "Israel", flag: "🇮🇱", response: "Rejected the court's jurisdiction, calling it politically motivated and without legal basis", color: "#c8102e" },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-3 items-start text-sm">
                        <span className="text-2xl flex-shrink-0">{item.flag}</span>
                        <div>
                          <div className="font-bold text-xs" style={{ color: item.color }}>{item.country}</div>
                          <div className="text-xs text-gray-600 mt-0.5">{item.response}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activePalTab === 3 && (
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>Displacement & the Refugee Crisis</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">The Gaza conflict produced one of the fastest displacement crises in modern history. Within weeks, over 1.9 million people — roughly 85% of Gaza's population — were forced from their homes.</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: "Population displaced", value: "1.9M+", icon: "Users" },
                      { label: "% of total population", value: "~85%", icon: "BarChart2" },
                      { label: "UN shelters established", value: "150+", icon: "Home" },
                      { label: "People per shelter (avg)", value: "12,000+", icon: "AlertTriangle" },
                    ].map((stat, i) => (
                      <div key={i} className="p-4 rounded-xl text-center" style={{ background: "var(--gray-warm)" }}>
                        <Icon name={stat.icon} size={18} style={{ color: "var(--red)", margin: "0 auto 6px" }} />
                        <div className="text-xl font-bold" style={{ fontFamily: "Oswald", color: "var(--red)" }}>{stat.value}</div>
                        <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="pull-quote">
                    <p className="text-gray-700 text-sm leading-relaxed">"The displacement of civilians is one of the most devastating effects of armed conflict. The Geneva Conventions require all parties to allow civilians to flee to safety and to refrain from blocking humanitarian corridors."</p>
                    <cite className="text-xs text-gray-400 mt-2 block not-italic">— UNHCR, 2024 Report</cite>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h4 className="font-bold mb-3 text-sm" style={{ color: "var(--charcoal)" }}>What IHL Says About Displacement</h4>
                    <div className="space-y-3">
                      {["Forcible transfer of civilians is prohibited", "Safe passage must be allowed", "Civilians cannot be used as shields", "Refugee rights must be respected"].map((rule, i) => (
                        <div key={i} className="flex gap-2 items-start text-xs text-gray-600">
                          <Icon name="CheckCircle" size={13} style={{ color: "var(--red)", flexShrink: 0, marginTop: 1 }} />
                          {rule}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h4 className="font-bold mb-3 text-sm" style={{ color: "var(--charcoal)" }}>Discussion Questions</h4>
                    <div className="space-y-3 text-xs text-gray-600">
                      {["What obligations do neighbouring countries have to refugees?", "How can aid reach civilians when borders are controlled by warring parties?", "What should the international community do when IHL is violated?"].map((q, i) => (
                        <div key={i} className="p-3 rounded-lg leading-relaxed" style={{ background: "rgba(200,16,46,0.05)" }}>💬 {q}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CANADA ── */}
      <section id="canada" className="py-24 px-6" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <div className="reveal">
              <img src={CANADA_IMG} alt="UN Peacekeepers" className="w-full h-80 object-cover rounded-2xl shadow-xl" />
            </div>
            <div className="reveal">
              <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--red)" }}>🍁 Canada's Commitment</p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: "var(--charcoal)" }}>
                Canada &<br /><em>Humanitarian Law</em>
              </h2>
              <div className="section-divider" />
              <p className="text-gray-600 leading-relaxed text-sm">
                Canada has long championed international humanitarian law — from its delegation at the 1949 Geneva negotiations to decades of UN peacekeeping and foreign aid. Canada is widely regarded as a global leader in humanitarian action.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {canadaFacts.map((fact, i) => (
              <div key={i} className="reveal card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center" style={{ background: "rgba(200,16,46,0.1)" }}>
                  <Icon name={fact.icon} size={20} style={{ color: "var(--red)" }} />
                </div>
                <h3 className="font-bold text-sm mb-2" style={{ color: "var(--charcoal)" }}>{fact.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{fact.desc}</p>
              </div>
            ))}
          </div>
          <div className="reveal p-8 rounded-2xl" style={{ background: "var(--charcoal)" }}>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "Playfair Display" }}>Canada's Peacekeeping Legacy</h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">In 1956, Canadian diplomat <strong className="text-white">Lester B. Pearson</strong> proposed the first UN Emergency Force to resolve the Suez Crisis — an idea that earned him the Nobel Peace Prize and established Canada as the birthplace of modern peacekeeping.</p>
                <div className="flex flex-wrap gap-2">
                  {["Nobel Peace Prize 1957", "50+ UN Missions", "125,000+ Peacekeepers", "Top ICRC Donor"].map((badge, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(200,16,46,0.35)", color: "white" }}>{badge}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "UN peacekeeping missions participated in", value: "50+" },
                  { label: "Canadians who have served as peacekeepers", value: "125,000+" },
                  { label: "Annual humanitarian aid (approx.)", value: "$750M+" },
                  { label: "Year Geneva Conventions entered Canadian law", value: "1965" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-white/10 text-sm">
                    <span className="text-white/60">{item.label}</span>
                    <span className="font-bold" style={{ fontFamily: "Oswald", color: "var(--red)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTROVERSY ── */}
      <section id="controversy" className="py-24 px-6" style={{ background: "var(--gray-warm)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-16">
            <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--red)" }}>Critical Thinking</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: "var(--charcoal)" }}>
              Controversy &<br /><em>The Limits of Law</em>
            </h2>
            <div className="section-divider" />
            <p className="text-gray-600 max-w-3xl leading-relaxed text-sm">
              International humanitarian law only works if it's enforced. But who enforces it? And is it applied equally? These are among the most important — and contested — questions in global politics today.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {controversies.map((item, i) => (
              <div key={i} className="reveal card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}15` }}>
                    <Icon name={item.icon} size={22} style={{ color: item.color }} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-sm" style={{ color: "var(--charcoal)" }}>{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="reveal grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>Classroom Discussion Questions</h3>
              <div className="space-y-2">
                {[
                  "Should powerful nations be held to the same standard as smaller ones under international law?",
                  "If the ICC cannot enforce its rulings, does it still serve a purpose?",
                  "Is it possible to fight a 'humane war'? Where do you draw the line?",
                  "How should Canada respond when allies violate international humanitarian law?",
                  "What is the difference between a war crime and a justified military action?",
                ].map((q, i) => (
                  <div key={i} className="flex gap-3 items-start p-3 rounded-lg text-sm" style={{ background: "var(--gray-warm)" }}>
                    <span className="font-bold flex-shrink-0 text-xs" style={{ color: "var(--red)" }}>Q{i + 1}.</span>
                    <span className="text-gray-700 text-xs leading-relaxed">{q}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Playfair Display", color: "var(--charcoal)" }}>Key Terms to Know</h3>
                <div className="space-y-3">
                  {[
                    { term: "War Crime", def: "A serious violation of international humanitarian law that can be prosecuted by international courts." },
                    { term: "Proportionality", def: "The legal principle that harm to civilians must not be excessive compared to the military advantage gained." },
                    { term: "Distinction", def: "The requirement to always distinguish between combatants and civilians in military operations." },
                    { term: "ICC", def: "International Criminal Court — the world's first permanent court for prosecuting war crimes, genocide, and crimes against humanity." },
                  ].map((item, i) => (
                    <div key={i} className="border-l-2 pl-3 py-1" style={{ borderColor: "var(--red)" }}>
                      <div className="font-bold text-sm" style={{ color: "var(--charcoal)" }}>{item.term}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.def}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h4 className="font-bold mb-3 text-sm" style={{ color: "var(--charcoal)" }}>Learn More</h4>
                <div className="space-y-1">
                  {[
                    { label: "ICRC — International Committee of the Red Cross", url: "https://icrc.org" },
                    { label: "UN Human Rights Council", url: "https://ohchr.org" },
                    { label: "International Criminal Court", url: "https://icc-cpi.int" },
                    { label: "Canadian Red Cross", url: "https://redcross.ca" },
                  ].map((link, i) => (
                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs py-2 px-3 rounded-lg transition-colors hover:bg-red-50"
                      style={{ color: "var(--red)" }}>
                      <Icon name="ExternalLink" size={11} />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="reveal mt-16 text-center p-12 rounded-3xl relative overflow-hidden" style={{ background: "var(--charcoal)" }}>
            <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none" style={{ fontSize: 280, opacity: 0.04, color: "white", fontFamily: "Playfair Display" }}>✚</div>
            <div className="relative z-10">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Final Reflection</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "Playfair Display" }}>
                You Have a Responsibility<br /><em>to Know</em>
              </h2>
              <p className="text-white/65 max-w-xl mx-auto text-sm leading-relaxed mb-8">
                Understanding international humanitarian law is not just for lawyers and diplomats. As future voters, citizens, and leaders — understanding how these rules work, when they fail, and why they matter is part of being an engaged global citizen.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="https://icrc.org" target="_blank" rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: "var(--red)" }}>
                  Explore ICRC Resources
                </a>
                <button onClick={() => scrollTo("home")}
                  className="px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/25 transition-all hover:bg-white/10">
                  Back to Top
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "var(--red)" }}>✚</div>
            <span className="text-sm font-semibold" style={{ fontFamily: "Oswald", color: "var(--charcoal)", letterSpacing: "0.08em" }}>GENEVA CONVENTIONS — GRADE 10 EDUCATION</span>
          </div>
          <p className="text-xs text-gray-400 text-center">Educational resource for classroom use · Sourced from ICRC, UN, and international humanitarian organizations</p>
        </div>
      </footer>
    </div>
  );
}
