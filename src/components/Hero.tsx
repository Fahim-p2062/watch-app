import ShinyText from './ShinyText';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary-container">
      <div className="absolute inset-0 z-0">
        <img
          alt=""
          className="w-full h-full object-cover hero-img-zoom opacity-80"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7oeS-xVNTgVaVRPusu_cdN2ONTLdTh3O0e0DS2f06BwA4FNmcHbZAHPLIfVafiCHbO42ddUls0nQAoURIdDWoZe-WV-1dYdhCodl31BO2xb8ukhF2qvlBhrYr62i7_YbNeRgfmO3xezbV12uMgI6z0CmRSHVdf1wKm6PQNGbVUQIc_ty_2YUhzBvPIwBYowsu8uT1gZA6rlcLOrsAfgw8phah3gDOOXcwUQs9GDHpy0lLzlZMUrmFHXmN0i-fDwSe-AFJT2xKCkk"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-primary-container/50"></div>
        <div className="absolute inset-0 bg-primary-container/30"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center text-center px-4 mt-20">
        <h2 className="font-label-sm text-label-sm text-secondary tracking-[0.3em] uppercase mb-6 opacity-0 animate-[fadeIn_2s_ease-out_0.5s_forwards]">
          <ShinyText text="The Art of Time" disabled={false} speed={2} color="#D4AF37" shineColor="#ffffff" spread={90} className="" />
        </h2>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-12 opacity-0 animate-[fadeInUp_2s_ease-out_1s_forwards]">
          <ShinyText text="L'HORLOGE" disabled={false} speed={3} className="" color="#c9c6c5" shineColor="#D4AF37" />
        </h1>
        <a
          className="btn-luxury inline-block px-10 py-4 font-label-sm text-label-sm uppercase tracking-widest opacity-0 animate-[fadeIn_2s_ease-out_2s_forwards]"
          href="#collections"
        >
          Discover the Collection
        </a>
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity duration-300">
        <span className="font-label-sm text-[10px] tracking-widest text-primary uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-secondary to-transparent animate-pulse"></div>
      </div>
    </section>
  );
}
