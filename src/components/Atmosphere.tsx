"use client";

import { useState } from "react";
import { ParticleCard } from './MagicBento';

export default function Atmosphere() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      date: formData.get("date"),
    };

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        setTimeout(() => {
          setIsModalOpen(false);
          setStatus("idle");
        }, 3000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative min-h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden bg-primary-container py-32 px-gutter">
      <div className="absolute inset-0 z-0">
        <img
          alt="Boutique Atmosphere"
          className="w-full h-full object-cover opacity-40 filter grayscale"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwGwKk2te-RZv7cZkjn6hbru3PUKsc0Pmi_uClTymZEOVDXyY53eLnkoAV3F4FItSegLeD1rU2KbB_zNUGNMSaEOdlIcSM6VhLEItmYhNKzZVHjTXu_Ar9a63MAe8yCZ-5OHwLroB5kteglMB5u9ENzpS-LsQxijumxesmpjkfVw-K4Zq6B8JS48SftrJ_n03r4Wtc8TChJogbcUyHg63TTAq2zN-26MZFxA72pC8yaROqVFZzflHGOSVDCms6w9gWAmb-1bVADeo"
        />
        <div className="absolute inset-0 bg-primary-container/60 backdrop-blur-[2px]"></div>
      </div>
      
      <ParticleCard 
        className="magic-bento-card--border-glow relative z-10 text-center p-12 md:p-16 max-w-3xl mx-auto w-full"
        style={{ 
          background: 'rgba(18, 15, 23, 0.7)', 
          backdropFilter: 'blur(10px)',
          borderRadius: '40px', 
          border: '1px solid #2F293A',
          backgroundColor: 'rgba(18, 15, 23, 0.7)',
          '--glow-color': '212, 175, 55' 
        } as any}
        particleCount={15}
        glowColor="212, 175, 55"
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
      >
        <span className="material-symbols-outlined text-secondary text-4xl mb-6 block scroll-anim">diamond</span>
        <h3 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-8 leading-tight scroll-anim">
          Experience the Extraordinary.
        </h3>
        <p className="font-body-lg text-on-surface-variant mb-12 scroll-anim">
          Schedule a private viewing at our Geneva flagship or connect with a dedicated horological concierge.
        </p>

        <div className="relative z-10 scroll-anim">
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-luxury inline-block px-12 py-5 font-label-sm text-label-sm uppercase tracking-widest bg-transparent cursor-pointer"
          >
            Book an Appointment
          </button>
        </div>
      </ParticleCard>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-surface border border-hairline-gold p-10 max-w-md w-full relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h4 className="font-headline-md text-2xl text-primary mb-6 text-center">Request Appointment</h4>

            {status === "success" ? (
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-secondary text-5xl mb-4 block">check_circle</span>
                <p className="font-body-md text-primary">Your request has been received. Our concierge will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block font-label-sm text-secondary tracking-widest uppercase mb-2">Name</label>
                  <input required name="name" type="text" className="w-full bg-surface-container-high border-b border-hairline-gold px-4 py-3 text-primary focus:outline-none focus:border-secondary transition-colors font-body-md" />
                </div>
                <div>
                  <label className="block font-label-sm text-secondary tracking-widest uppercase mb-2">Email</label>
                  <input required name="email" type="email" className="w-full bg-surface-container-high border-b border-hairline-gold px-4 py-3 text-primary focus:outline-none focus:border-secondary transition-colors font-body-md" />
                </div>
                <div>
                  <label className="block font-label-sm text-secondary tracking-widest uppercase mb-2">Preferred Date</label>
                  <input required name="date" type="date" className="w-full bg-surface-container-high border-b border-hairline-gold px-4 py-3 text-primary focus:outline-none focus:border-secondary transition-colors font-body-md [color-scheme:dark]" />
                </div>
                {status === "error" && (
                  <p className="text-error text-sm text-center">Failed to submit request. Please try again.</p>
                )}
                <button
                  disabled={status === "submitting"}
                  type="submit"
                  className="btn-luxury mt-4 px-8 py-4 font-label-sm uppercase tracking-widest bg-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
