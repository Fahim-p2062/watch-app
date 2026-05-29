"use client";

import { useEffect, useState } from "react";
import type { Watch } from "@/app/api/watches/route";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

export default function Collection() {
  const [watches, setWatches] = useState<Watch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWatches() {
      try {
        const res = await fetch("/api/watches");
        if (res.ok) {
          const data = await res.json();
          setWatches(data);
        }
      } catch (error) {
        console.error("Failed to fetch watches", error);
      } finally {
        setLoading(false);
      }
    }
    fetchWatches();
  }, []);

  return (
    <section className="py-32 bg-surface border-y border-hairline-gold relative" id="collections-section">
      <div className="px-gutter mb-20 flex justify-between items-end max-w-[1400px] mx-auto scroll-anim">
        <div>
          <p className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase mb-4">
            Masterpieces
          </p>
          <h2 className="font-headline-lg text-headline-lg text-primary">
            The Obsidian Collection.
          </h2>
        </div>
        <a className="hidden md:inline-flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant hover:text-secondary transition-colors uppercase tracking-widest" href="#">
          View All <span className="material-symbols-outlined text-sm">chevron_right</span>
        </a>
      </div>

      <div className="w-full">
        {loading ? (
          <div className="flex items-center justify-center w-full py-20">
            <span className="text-secondary font-label-sm tracking-widest animate-pulse">Loading Collection...</span>
          </div>
        ) : (
          <ScrollStack 
            itemDistance={100} 
            itemScale={0.05} 
            baseScale={0.8}
            blurAmount={2}
          >
            {watches.map((watch) => (
              <ScrollStackItem key={watch.id}>
                <div className="bg-[#141414] border border-hairline-gold overflow-hidden flex flex-col md:flex-row items-stretch h-full w-full rounded-[40px]">
                  <div className="w-full md:w-1/2 p-12 bg-gradient-to-tr from-black via-[#0a0a0a] to-black relative flex items-center justify-center">
                    <img
                      alt={watch.imageAlt}
                      className={`w-full max-w-[300px] object-contain drop-shadow-2xl filter ${watch.style}`}
                      src={watch.imageUrl}
                    />
                  </div>
                  <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
                    <h5 className="font-headline-lg text-4xl text-primary mb-4">{watch.name}</h5>
                    <p className="font-label-sm text-label-sm text-secondary uppercase tracking-wider mb-8">{watch.materials}</p>
                    
                    <p className="font-body-lg text-on-surface-variant mb-12">
                      Experience the pinnacle of horological engineering with the {watch.name}. 
                      Every detail is meticulously crafted to perfection.
                    </p>

                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-body-md text-2xl text-primary">{watch.price}</span>
                      <button className="btn-luxury inline-block px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest bg-transparent cursor-pointer">
                        Discover
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        )}
      </div>
    </section>
  );
}
