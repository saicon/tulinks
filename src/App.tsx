import { HeroOrbit } from './components/HeroOrbit'

const cards = [
  {
    title: 'Integrated Spaces',
    body: 'We design commercial interiors and events where the digital elements feel like a natural part of that room.',
    bgPosition: '8% 58%',
  },
  {
    title: 'Digital Experiences',
    body: 'We create high-quality animations and designs that look great on everything from giant wall displays to mobile apps.',
    bgPosition: '50% 58%',
  },
  {
    title: 'Consult & management',
    body: 'We handle the coordination of big, complex projects so the creative vision and the technical output work perfectly together.',
    bgPosition: '94% 58%',
  },
]

function App() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[576px] overflow-x-hidden bg-[#f8f6fc] text-[#1f1b44]">
      <section className="relative px-5 pb-0 pt-5">
        <p className="text-[38px] font-semibold leading-none tracking-tight text-[#4d45c8]">Tulinks</p>
        <div className="relative z-20 mt-8 max-w-[320px] text-[58px] font-semibold leading-[0.93] tracking-[-0.04em]">
          <p>Connecting</p>
          <p>the <span className="text-[#4b42d9]">Gap</span></p>
          <p>Between</p>
        </div>

        <HeroOrbit />

        <div className="relative z-20 -mt-20 ml-auto w-fit bg-[#e5e82e] px-2 py-1 text-[60px] font-semibold leading-[0.9] tracking-[-0.04em]">
          <p>Digital and</p>
          <p>Space</p>
        </div>
      </section>

      <section className="px-9 pt-7 text-center">
        <p className="mx-auto max-w-[420px] text-[23px] leading-[1.3] text-[#222035]">
          By combining our background in interior design with digital product expertise, we remove the wall
          between physical buildings and digital screens.
        </p>
      </section>

      <section className="mt-8 rounded-t-[50%_10%] bg-[#ece8f9] px-6 pb-8 pt-14">
        <h2 className="mb-7 text-center text-[78px] font-semibold leading-none tracking-[-0.04em] text-[#1e1a44]">
          Our services
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {cards.map((card) => (
            <article key={card.title} className="overflow-hidden rounded-lg bg-white shadow-[0_8px_20px_rgba(40,30,80,0.08)]">
              <div
                className="h-[88px] w-full bg-cover bg-no-repeat"
                style={{
                  backgroundImage: "url('/assets/reference-full.png')",
                  backgroundSize: `${SOURCE_W_FOR_BG}px ${SOURCE_H_FOR_BG}px`,
                  backgroundPosition: card.bgPosition,
                }}
              />
              <div className="p-3">
                <h3 className="text-[28px] font-semibold leading-[1.02] tracking-[-0.02em] text-[#202046]">{card.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.3] text-[#242041]">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-4 bg-[#4b43be] px-6 py-12 text-center text-white">
        <h2 className="text-[80px] font-semibold leading-none tracking-[-0.04em]">Contact us</h2>
        <p className="mt-3 text-[30px] leading-tight">hello@tulinks.co | +852 6663 2644</p>
      </footer>
    </main>
  )
}

const SOURCE_W_FOR_BG = 576
const SOURCE_H_FOR_BG = 1024

export default App
