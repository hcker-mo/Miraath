const SCHEDULE_PHASES = [
  { title: "Usūl ul-Fiqh", date: "Saturday", desc: "Al-Waraqāt by Al-Mahalli. 11:00 AM - 12:30 PM." },
  { title: "Hadith", date: "Monday", desc: "'Umdatul Ahkām. 5:00 PM - 6:30 PM. Remote via Zoom." },
  { title: "Tazkiya", date: "Tuesday", desc: "Mukhtasar Minhāj al-Qāsidin. 6:30 PM - 8:00 PM." },
];

export default function RoadmapPage() {

  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Schedule
        </h1>
        <p className="text-miraath-espresso/70 mb-4">Prophetic Inheritance 3 — Quarter 3</p>
        <p className="text-miraath-espresso/50 text-sm mb-12">January 17 — February 17, 2026</p>

        <div className="relative">
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-miraath-terracotta/20" />
          <div className="space-y-12">
            {SCHEDULE_PHASES.map((phase) => (
              <div key={phase.title} className="relative flex gap-8">
                <div className="hidden md:flex w-4 h-4 rounded-full bg-miraath-terracotta shrink-0 absolute left-6 top-1 -translate-x-1/2 z-10" />
                <div className="md:ml-20 flex-1 p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/20 transition-all">
                  <span className="inline-block px-4 py-2 bg-miraath-terracotta/10 text-miraath-terracotta rounded-miraath text-sm font-medium mb-4">
                    {phase.date}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-miraath-espresso mb-2">{phase.title}</h3>
                  <p className="text-miraath-espresso/70 leading-relaxed">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
