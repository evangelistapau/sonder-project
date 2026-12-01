import { HeroStatsBar } from "./components/HeroStatsBar";
import { SiteHeader } from "./components/SiteHeader";
import { UnsentBoard } from "./components/UnsentBoard";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1F1D1A]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero & Simple Dashboard Strip */}
        <section className="relative overflow-hidden px-6 pb-14 pt-12 sm:pb-20 sm:pt-18">
          {/* Subtle warm paper aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-radial from-[#EDE1CF]/75 via-[#F6EFE3]/40 to-transparent blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD5C5] bg-white/75 px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-[#7A7167]">
              <span>Seeking Stories</span>
              <span aria-hidden="true">·</span>
              <span>Anonymous Space</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-normal tracking-tight text-[#1F1D1A] sm:text-6xl">
              Sonder
            </h1>
            <p className="mt-3 max-w-2xl font-serif text-xl italic leading-relaxed text-[#5D544B] sm:text-2xl">
              /ˈsɒn.dər/ — the quiet realization that every stranger passing by
              is living a life as vivid, tender, and complicated as your own.
            </p>

            {/* Simple Dashboard Overview + Get Started Button */}
            <HeroStatsBar />
          </div>
        </section>

        {/* Gentle Letter: Introduction, Vision & Mission */}
        <section id="letter" className="scroll-mt-20 px-6 pb-16 sm:pb-24">
          <div className="mx-auto max-w-4xl">
            <article className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-7 shadow-[0_20px_50px_-34px_rgba(31,29,26,0.3)] sm:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8075]">
                A small note before you scroll
              </p>

              <h2 className="mt-4 font-serif text-2xl font-normal text-[#1F1D1A] sm:text-3xl">
                Hey, stranger—or maybe, hey, kindred spirit.
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#423B34] sm:text-[17px]">
                <p>
                  We don’t know each other’s names, and we will probably never
                  cross paths on the street. Still, if you found your way here
                  today, there is a good chance you are carrying a sentence you
                  never got to finish, an apology that stayed in your throat, or
                  a quiet thank-you meant for someone who is no longer in your
                  life.
                </p>
                <p>
                  This is <strong className="font-medium text-[#1F1D1A]">Sonder</strong>—a
                  soft, unhurried corner of the internet built for{" "}
                  <em className="font-serif italic">seeking stories</em>. Not
                  the polished highlights people post when everything is fine,
                  but the honest, unsent things we keep folded inside our
                  pockets.
                </p>
              </div>

              {/* Informal Vision & Mission Note Cards */}
              <div className="mt-10 grid gap-5 border-t border-[#ECE4D7] pt-8 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E9E0D2] bg-[#FAF6EE] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#847A6F]">
                    What we hope for (Vision)
                  </p>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-[#26221E]">
                    A quieter world where no heavy thought has to stay lonely—where
                    realizing someone else has felt the exact same ache makes the
                    night feel a little less vast.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2E8DF] bg-[#F3F7F2] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C7259]">
                    How we hold space (Mission)
                  </p>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-[#26221E]">
                    To give you an anonymous place to set down the words you
                    couldn’t say out loud, and to let strangers who understand
                    leave a small, gentle note of comfort beside yours.
                  </p>
                </div>
              </div>

              <p className="mt-8 font-serif text-base italic text-[#6D6358]">
                Take a breath, read gently, and whenever you’re ready, scroll
                down to leave a note of your own.
              </p>
            </article>
          </div>
        </section>

        {/* Scroll-down Interactive Unsent-Project-Style Board */}
        <UnsentBoard />
      </main>

      <footer className="border-t border-[#E6DDD0] bg-[#FAF7F2] px-6 py-8 text-center text-xs text-[#847A6F]">
        <p>
          Sonder · Seeking Stories — made for quiet honesty and gentle
          solidarity.
        </p>
      </footer>
    </div>
  );
}
