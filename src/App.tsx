function App() {
  const services = [
    {
      title: 'Snowmobiles',
      desc: 'High-performance upgrades, maintenance, and repair for trail and mountain sleds.',
    },
    {
      title: 'ATVs & UTVs',
      desc: 'Complete service for recreational and work-focused machines.',
    },
    {
      title: 'Dirt Bikes',
      desc: 'Suspension setup, engine builds, and race-ready preparation.',
    },
    {
      title: 'Power Equipment',
      desc: 'Professional maintenance for generators, compressors, and heavy equipment.',
    },
  ]

  const reviews = [
    {
      name: 'Jake R.',
      text: "Postler's got my Ski-Doo running better than new. These guys know sleds inside and out.",
    },
    {
      name: 'Sarah M.',
      text: 'Fast, honest, and they actually listen to what you want. Fixed my RZR in half the time others quoted.',
    },
    {
      name: 'Mike T.',
      text: 'Built my race sled here. The attention to detail is unreal. This is the only shop I trust.',
    },
  ]

  const gallery = [1, 2, 3]

  return (
    <main className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes heroReveal {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.96);
            filter: blur(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes logoSlideTop {
          0% {
            opacity: 0;
            transform: translateX(-30px) skewX(-10deg);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateX(0) skewX(-12deg);
            filter: blur(0);
          }
        }

        @keyframes logoSlideBottom {
          0% {
            opacity: 0;
            transform: translateX(30px) skewX(-10deg);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateX(0) skewX(-12deg);
            filter: blur(0);
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.45;
            transform: scaleX(1);
          }
          50% {
            opacity: 0.9;
            transform: scaleX(1.08);
          }
        }

        @keyframes hazeDrift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(10px, -8px, 0) scale(1.03);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes scrollPulse {
          0%, 100% {
            opacity: 0.45;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(6px);
          }
        }

        @keyframes performanceHit {
          0% {
            opacity: 0;
            transform: scale(0.72) translateY(18px);
            filter: blur(10px);
          }
          55% {
            opacity: 1;
            transform: scale(1.12) translateY(0);
            filter: blur(0);
          }
          75% {
            transform: scale(0.97) translateY(0);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
        }

        @keyframes exhaustGlow {
          0% {
            opacity: 0;
            transform: scaleX(0.65) scaleY(0.8);
          }
          35% {
            opacity: 1;
          }
          100% {
            opacity: 0.65;
            transform: scaleX(1) scaleY(1);
          }
        }

        @keyframes smokeTrail {
          0% {
            opacity: 0;
            transform: translate3d(0, 10px, 0) scale(0.82);
            filter: blur(8px);
          }
          50% {
            opacity: 0.75;
          }
          100% {
            opacity: 0;
            transform: translate3d(48px, -24px, 0) scale(1.3);
            filter: blur(22px);
          }
        }

        @keyframes emberPulse {
          0%, 100% {
            opacity: 0.50;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.08);
          }
        }

        .hero-wrap {
          animation: heroReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .logo-top {
          animation: logoSlideTop 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
        }

        .logo-bottom {
          animation: logoSlideBottom 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.28s both;
        }

        .hero-glow-line {
          animation: glowPulse 2.8s ease-in-out infinite;
        }

        .hero-haze {
          animation: hazeDrift 8s ease-in-out infinite;
        }

        .scroll-indicator {
          animation: scrollPulse 2.2s ease-in-out infinite;
        }

        .logo-stroke {
          -webkit-text-stroke: 2px rgba(37, 99, 235, 0.85);
        }

        .performance-hit {
          display: inline-block;
          position: relative;
          animation: performanceHit 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.18s both;
        }

        .performance-hit::before {
          content: "";
          position: absolute;
          left: 8%;
          right: 4%;
          bottom: 6%;
          height: 24%;
          background:
            radial-gradient(circle at 20% 50%, rgba(255,115,0,0.85), transparent 28%),
            radial-gradient(circle at 48% 50%, rgba(255,68,0,0.7), transparent 30%),
            radial-gradient(circle at 72% 50%, rgba(255,160,0,0.55), transparent 26%);
          filter: blur(14px);
          z-index: -1;
          animation: exhaustGlow 0.7s ease-out 0.35s both, emberPulse 2s ease-in-out 1.2s infinite;
        }

.performance-hit::after {
  content: "";
  position: absolute;
  right: -6%;
  top: 18%;
  width: 34%;
  height: 64%;
  background:
    radial-gradient(circle at 20% 28%, rgba(255,255,255,0.78), transparent 18%),
    radial-gradient(circle at 42% 42%, rgba(245,245,245,0.56), transparent 24%),
    radial-gradient(circle at 64% 58%, rgba(210,210,210,0.42), transparent 30%),
    radial-gradient(circle at 82% 76%, rgba(150,150,150,0.28), transparent 36%);
  filter: blur(20px);
  z-index: -1;
  animation: smokeTrail 1.25s ease-out 0.45s both;
}

        @media (prefers-reduced-motion: reduce) {
          .hero-wrap,
          .logo-top,
          .logo-bottom,
          .hero-glow-line,
          .hero-haze,
          .scroll-indicator,
          .performance-hit,
          .performance-hit::before,
          .performance-hit::after {
            animation: none !important;
          }
        }

        @media (max-width: 640px) {
  .logo-stroke {
    -webkit-text-stroke: 1px rgba(59, 130, 246, 0.45);
  }

  .hero-wrap {
    max-width: 100%;
    padding-inline: 1.25rem;
  }

  .hero-top-line,
  .hero-glow-line {
    width: 96px !important;
  }

  .hero-title {
    font-size: 3.2rem !important;
    line-height: 0.9 !important;
    letter-spacing: -0.06em !important;
    text-shadow:
      0 0 8px rgba(37, 99, 235, 0.28),
      0 4px 16px rgba(0, 0, 0, 0.72) !important;
  }

  .hero-subtitle {
    margin-top: 1.25rem !important;
    max-width: 22rem !important;
    font-size: 0.72rem !important;
    line-height: 1.55 !important;
    letter-spacing: 0.22em !important;
  }

  .hero-cta-group {
    margin-top: 1.75rem !important;
    width: 100%;
  }

  .hero-cta-group button {
    width: 100%;
  }

  .hero-haze,
  .hero-terrain {
    opacity: 0.18 !important;
    filter: blur(10px);
  }

  .performance-smoke,
  .performance-ember,
  .spark {
    display: none !important;
  }

  .scroll-indicator {
    display: none !important;
  }
}
      `}</style>

      <section className="relative h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.28),transparent_34%),linear-gradient(to_bottom,rgba(5,10,20,0.5),rgba(0,0,0,0.88))]" />
        <div className="hero-haze absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(59,130,246,0.24),transparent_22%),radial-gradient(circle_at_30%_75%,rgba(255,255,255,0.06),transparent_18%),radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.16),transparent_20%)]" />

        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(to_top,rgba(0,0,0,0.95),rgba(0,0,0,0.3),transparent)]" />

        <div className="absolute inset-x-0 bottom-0 h-[38%] opacity-70">
          <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(circle_at_12%_100%,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_34%_100%,rgba(255,255,255,0.07),transparent_20%),radial-gradient(circle_at_57%_100%,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_79%_100%,rgba(255,255,255,0.06),transparent_22%)]" />
          <div className="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(to_top,rgba(255,255,255,0.1),transparent_35%)] [clip-path:polygon(0_100%,0_70%,10%_58%,18%_66%,28%_48%,38%_62%,48%_42%,60%_60%,72%_38%,82%_54%,92%_36%,100%_48%,100%_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(to_top,rgba(37,99,235,0.28),transparent_55%)] [clip-path:polygon(0_100%,0_78%,12%_64%,24%_72%,36%_52%,46%_66%,58%_44%,68%_60%,80%_40%,90%_52%,100%_38%,100%_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-full bg-[linear-gradient(to_top,rgba(0,0,0,0.95),transparent_42%)] [clip-path:polygon(0_100%,0_82%,9%_74%,18%_78%,29%_60%,40%_70%,52%_54%,65%_68%,76%_52%,87%_64%,100%_50%,100%_100%)]" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.72),transparent_22%,transparent_78%,rgba(0,0,0,0.72))]" />

        <div className="absolute inset-0 flex items-center justify-center px-4 md:px-8">
          <div className="hero-wrap relative mx-auto flex max-w-7xl flex-col items-center text-center">
            <div className="mb-5 h-px w-28 bg-gradient-to-r from-transparent via-blue-400 to-transparent md:w-44" />

            <div className="relative">
              <div className="absolute inset-0 translate-y-4 bg-blue-500/25 blur-2xl" />

              <h1 className="logo-top logo-stroke relative text-center uppercase italic font-black leading-[0.9] tracking-[-0.04em] text-white [text-shadow:_0_0_12px_rgba(37,99,235,0.45),_0_8px_25px_rgba(0,0,0,0.8)] text-[clamp(3rem,9vw,8.2rem)]">
                <span>POSTLER&apos;S </span>
                <span className="performance-hit relative inline-block">PERFORMANCE</span>
              </h1>

              <h2 className="logo-bottom logo-stroke relative mt-1 text-center uppercase italic font-black leading-[0.9] tracking-[-0.04em] text-white [text-shadow:_0_0_12px_rgba(37,99,235,0.45),_0_8px_25px_rgba(0,0,0,0.8)] text-[clamp(2.7rem,8vw,7rem)]">
                POWERSPORTS
              </h2>
            </div>

            <div className="hero-glow-line mt-5 h-[3px] w-40 rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_22px_rgba(37,99,235,0.85)] md:w-64" />

            <p className="mt-8 max-w-3xl text-xs uppercase tracking-[0.35em] text-zinc-300/85 md:text-sm">
              Complete Service Technician • Performance • Repair • Diagnostics
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="border border-blue-500/70 bg-blue-600 px-8 py-4 text-sm font-bold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_28px_rgba(37,99,235,0.35)]">
                Request Service
              </button>
              <button className="border border-white/15 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.22em] text-zinc-100 transition-all duration-300 hover:border-blue-400/60 hover:bg-white/10">
                View Services
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 flex justify-center">
          <div className="scroll-indicator flex flex-col items-center gap-3 text-zinc-400">
            <span className="text-[10px] uppercase tracking-[0.35em] md:text-xs">Scroll to explore</span>
            <span className="h-10 w-[1px] bg-gradient-to-b from-blue-500 to-transparent" />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-16 text-3xl font-black uppercase tracking-wide md:text-4xl">
            <span className="text-blue-500">//</span> What We Do
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden border border-zinc-800 bg-zinc-900/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/70 hover:bg-zinc-900"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="mb-5 h-1 w-12 bg-blue-500/80 transition-all duration-300 group-hover:w-20" />
                <h3 className="mb-4 text-xl font-bold uppercase tracking-wide text-white transition-colors duration-300 group-hover:text-blue-400">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-16 text-3xl font-black uppercase tracking-wide md:text-4xl">
            <span className="text-blue-500">//</span> Gallery
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {gallery.map((i) => (
              <div
                key={i}
                className="group relative aspect-video overflow-hidden border border-zinc-800 bg-zinc-900"
              >
                <img
                  src={`/${i}.jpg`}
                  alt={`Gallery image ${i}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="mb-16 text-3xl font-black uppercase tracking-wide md:text-4xl">
            <span className="text-blue-500">//</span> Reviews
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="relative border border-zinc-800 bg-zinc-900/90 p-8 transition-all duration-300 hover:border-blue-500/60"
              >
                <div className="mb-5 flex gap-1 text-blue-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>
                <p className="mb-6 text-lg leading-relaxed text-zinc-300">"{review.text}"</p>
                <p className="font-bold uppercase tracking-wide text-blue-400">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-800 bg-zinc-950 py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-4 text-center text-3xl font-black uppercase tracking-wide md:text-4xl">
            Get In Touch
          </h2>
          <p className="mb-16 text-center text-zinc-400">
            Ready to service your machine? Drop us a line.
          </p>

          <form className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-wide">Name</label>
                <input
                  type="text"
                  className="w-full border border-zinc-800 bg-zinc-900 p-4 text-white transition-colors focus:border-blue-500 focus:outline-none"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  className="w-full border border-zinc-800 bg-zinc-900 p-4 text-white transition-colors focus:border-blue-500 focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide">Phone</label>
              <input
                type="tel"
                className="w-full border border-zinc-800 bg-zinc-900 p-4 text-white transition-colors focus:border-blue-500 focus:outline-none"
                placeholder="(555) 555-5555"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold uppercase tracking-wide">Message</label>
              <textarea
                className="h-40 w-full resize-none border border-zinc-800 bg-zinc-900 p-4 text-white transition-colors focus:border-blue-500 focus:outline-none"
                placeholder="Tell us about your machine and what you need..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 py-4 text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_24px_rgba(37,99,235,0.35)]"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-8 px-4 text-center text-sm text-zinc-500">
        <p>Postler&apos;s Performance Powersports</p>
      </footer>
    </main>
  )
}

export default App