import { HOME } from '../../data/content'

export function Providers() {
  const { providers } = HOME
  return (
    <section className="py-9 bg-surface-tint" data-rp="home-providers">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="text-left mb-6 max-w-full reveal">
          <h2>{providers.h2}</h2>
          <p className="text-body-lg">{providers.introLg}</p>
          <p>{providers.intro}</p>
        </div>
        <ul className="flex flex-wrap gap-3 reveal">
          {providers.chips.map((chip) => (
            <li
              key={chip}
              className="font-ui text-[0.875rem] font-bold text-maroon-900 bg-white border-[1.5px] border-plum-300 rounded-full py-[10px] px-5 transition-colors duration-base ease-in-out hover:bg-maroon-900 hover:border-maroon-900 hover:text-white"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
