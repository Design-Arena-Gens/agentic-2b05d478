import { LuArrowRight, LuCompass, LuZap } from "react-icons/lu";
import { Atmosphere } from "../components/Atmosphere";
import { SurpriseFeed } from "../components/SurpriseFeed";

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <Atmosphere />
      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 pb-16 pt-24 lg:px-12">
        <header className="rounded-3xl border border-white/5 bg-slate-950/40 p-10 backdrop-blur-3xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.4em] text-slate-300">
                <LuCompass className="h-3.5 w-3.5" />
                Immersion guidée
              </div>
              <h1 className="text-4xl font-display tracking-tight text-white sm:text-5xl">
                Surprends-moi : un laboratoire d&apos;instants inattendus
              </h1>
              <p className="text-lg text-slate-300/90">
                Active un générateur d&apos;expériences sensorielles, poétiques et ludiques. Chaque surprise est
                unique, éphémère et personnalisée à la seconde où tu la découvres.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#experience"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500/80 via-sky-400/90 to-emerald-400/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-xl shadow-purple-500/25 transition hover:translate-y-[-2px]"
                >
                  Lancer une surprise
                  <LuArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-3 text-sm text-slate-200">
                  <LuZap className="h-4 w-4 text-purple-300" />
                  Recalibrage automatique toutes les 42 secondes
                </div>
              </div>
            </div>
            <div className="relative flex h-40 w-full max-w-sm items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/20 via-sky-400/10 to-transparent blur-3xl" />
              <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-white/10 bg-white/10 shadow-2xl shadow-purple-500/30">
                <div className="animate-pulseGlow absolute inset-4 rounded-2xl bg-gradient-to-br from-purple-500/40 via-sky-400/20 to-emerald-400/30" />
                <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.5em] text-white">
                  wow
                </span>
              </div>
            </div>
          </div>
        </header>

        <section id="experience" className="relative z-10">
          <SurpriseFeed />
        </section>

        <footer className="relative z-10 flex flex-col items-center gap-3 border-t border-white/5 py-6 text-xs text-slate-400">
          <p>Fait pour vous surprendre, instant après instant.</p>
          <div className="flex gap-4">
            <span>Mode expérimental activé</span>
            <span>Sans piste audio, tout se joue dans l&apos;imaginaire</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
