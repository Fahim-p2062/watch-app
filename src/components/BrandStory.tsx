import { ParticleCard } from './MagicBento';

export default function BrandStory() {
  return (
    <section className="py-section-gap px-gutter bg-primary-container relative flex justify-center">
      <ParticleCard 
        className="magic-bento-card--border-glow w-full max-w-5xl mx-auto flex flex-col items-center text-center p-8 md:p-16 lg:p-24"
        style={{ 
          background: '#120F17', 
          borderRadius: '40px', 
          border: '1px solid #2F293A',
          backgroundColor: '#120F17',
          '--glow-color': '212, 175, 55' 
        } as any}
        particleCount={20}
        glowColor="212, 175, 55"
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
      >
        <div className="w-[1px] h-24 bg-secondary/30 mx-auto mb-16 scroll-anim"></div>
        <h3 className="font-headline-lg text-headline-lg text-primary mb-12 scroll-anim">
          Eternity, Crafted by Hand.
        </h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed scroll-anim">
          In the heart of the Swiss Alps, time is not merely measured; it is sculpted. For over a century, L'HORLOGE has blended cinematic drama with rigorous horological precision. Every gear, every facet, speaks to a heritage of uncompromising excellence, designed for those who understand that true luxury lies in the unseen details.
        </p>
        <div className="mt-16 inline-flex items-center gap-4 text-secondary hover:text-primary transition-colors duration-300 cursor-pointer scroll-anim">
          <span className="font-label-sm text-label-sm uppercase tracking-widest">Our Heritage</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </div>
      </ParticleCard>
    </section>
  );
}
