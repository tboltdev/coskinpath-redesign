import { ABOUT } from '../../data/content'
import { RichText } from '../shared/RichText'

export function Leadership() {
  const { leadership } = ABOUT
  return (
    <section className="py-9" data-rp="about-leadership">
      <div className="max-w-container mx-auto px-5 md:px-[clamp(20px,5vw,64px)]">
        <div className="reveal">
          <h2>{leadership.h2}</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {leadership.team.map((member) => (
            <article
              key={member.name}
              className="bg-white border border-border rounded-lg p-7 shadow-sm transition-all duration-base hover:shadow-lg hover:-translate-y-1 reveal"
            >
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-28 h-28 rounded-full object-cover mb-5 border-[3px] border-plum-300"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="w-28 h-28 rounded-full mb-5 border-[3px] border-plum-300 bg-maroon-900 text-white font-heading font-extrabold text-[1.75rem] tracking-[0.02em] flex items-center justify-center"
                >
                  {member.avatarInitials}
                </div>
              )}
              <h3 className="text-[1.125rem] mb-1">{member.name}</h3>
              <span className="block font-ui text-caption font-bold uppercase tracking-[0.04em] text-plum-700 mb-4">
                {member.credential}
              </span>
              <div className="space-y-4">
                {member.bio.map((p, i) => (
                  <RichText key={i} as="p" className="text-[0.9375rem]" text={p} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
