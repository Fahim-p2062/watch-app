import { ParticleCard } from './MagicBento';

export default function Craftsmanship() {
  return (
    <section className="py-section-gap px-gutter bg-primary-container relative flex justify-center">
      <ParticleCard 
        className="magic-bento-card--border-glow w-full max-w-[1400px] mx-auto p-8 md:p-16"
        style={{ 
          background: '#120F17', 
          borderRadius: '40px', 
          border: '1px solid #2F293A',
          backgroundColor: '#120F17',
          '--glow-color': '212, 175, 55' 
        } as any}
        particleCount={25}
        glowColor="212, 175, 55"
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="font-headline-lg text-headline-lg text-primary mb-10 scroll-anim">
              The Anatomy of Perfection.
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 scroll-anim">
              Beneath the sapphire crystal beats a mechanical heart of unparalleled complexity. Over 400 individual components, hand-polished and assembled by master watchmakers in Geneva, operate in silent symphony to conquer gravity itself.
            </p>
            <ul className="flex flex-col">
              <li className="py-6 border-b border-hairline-gold flex justify-between items-center group scroll-anim">
                <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Movement</span>
                <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">Calibre 9981 Hand-Wound</span>
              </li>
              <li className="py-6 border-b border-hairline-gold flex justify-between items-center group scroll-anim">
                <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Power Reserve</span>
                <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">120 Hours</span>
              </li>
              <li className="py-6 border-b border-hairline-gold flex justify-between items-center group scroll-anim">
                <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Complications</span>
                <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">Flying Tourbillon, Moon Phase</span>
              </li>
              <li className="py-6 border-b border-hairline-gold flex justify-between items-center group scroll-anim">
                <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase">Materials</span>
                <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">18k Rose Gold, Grade 5 Titanium</span>
              </li>
            </ul>
          </div>
          <div className="order-1 lg:order-2 relative scroll-anim">
            <div className="absolute -inset-4 border border-hairline-gold z-0 hidden md:block opacity-50"></div>
            <img
              alt="Watch Movement Detail"
              className="w-full h-auto aspect-square object-cover relative z-10 filter grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 rounded-3xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB09G28Av9k2EiQEkaJtk8GTwQGQsQLxQy4ttI7TH2eU-4YQe2-0QEStBveubvH-MW6RJ0C-oEDuCkAxn-RF4i9dU1YIUd9_9APIzFEM3BXJzkDy7d_mXkB7MRK-Mr2ko_YclFvz49MBfsQ44R7PPEpYjwDLf2aUwvV9FXB-P4Ap2XLDQDW5RwBfEJPP2bmP6WJuRuyF3D1tN4-9NoqMZw7ViniphTE15z5Dc5B4XA8SyNHrrLvWnXWAjFZDaZIRRPDk9XtNvJIdUs"
            />
          </div>
        </div>
      </ParticleCard>
    </section>
  );
}
