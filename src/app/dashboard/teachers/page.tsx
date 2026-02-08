import { TEACHERS, SITE } from "@/lib/site-data";

export default function TeachersPage() {

  return (
    <div className="p-8 md:p-12">
      <div className="max-w-5xl">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-miraath-espresso mb-2">
          Our Teachers
        </h1>
        <p className="text-miraath-espresso/70 mb-12">
          Prophetic Inheritance instructors — Sh Abdullahi, Sh Kyle, and Sh Ghazaly
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {TEACHERS.map((teacher) => (
            <div
              key={teacher.name}
              className="flex flex-col items-center p-8 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60 shadow-warm hover:border-miraath-terracotta/20 transition-all"
            >
              <div className="w-24 h-24 rounded-full bg-miraath-amber/20 flex items-center justify-center mb-4">
                <span className="text-miraath-amber text-3xl font-arabic">ع</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-miraath-espresso">{teacher.name}</h2>
              <p className="text-miraath-terracotta/80 text-sm font-arabic mt-1">{teacher.arabic}</p>
              {teacher.handle && teacher.instagram && (
                <a
                  href={teacher.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-miraath-espresso/60 hover:text-miraath-terracotta text-sm mt-2 transition-colors"
                >
                  {teacher.handle}
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-miraath-lg border border-miraath-espresso/10 bg-white/60">
          <h3 className="font-display text-lg font-semibold text-miraath-espresso mb-3">Prophetic Inheritance</h3>
          <p className="text-miraath-espresso/70 text-sm leading-relaxed mb-4">
            Sh Abdullahi, Sh Kyle, and Sh Ghazaly teach the Prophetic Inheritance programme — Usūl ul-Fiqh (Al-Waraqāt), Hadith ('Umdatul Ahkām), and Tazkiya (Mukhtasar Minhāj al-Qāsidin).
          </p>
          <p className="text-miraath-espresso/60 text-sm">
            Connect with us{" "}
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-miraath-terracotta hover:text-miraath-terracotta-light">
              @miraathinstitute
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
