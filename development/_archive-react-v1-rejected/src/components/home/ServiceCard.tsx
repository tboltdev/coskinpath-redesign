import { Icon } from '../icons/Icon'

interface ServiceCardProps {
  icon: string
  title: string
  body: string
  linkText: string
}

export function ServiceCard({ icon, title, body, linkText }: ServiceCardProps) {
  return (
    <div className="group reveal bg-white border border-border rounded-lg py-6 px-5 flex flex-col h-full transition-all duration-base ease-in-out hover:-translate-y-1.5 hover:shadow-lg hover:border-plum-300">
      <div className="w-[52px] h-[52px] rounded-md bg-maroon-900 text-white flex items-center justify-center mb-5 transition-all duration-base ease-in-out group-hover:bg-garnet-700 group-hover:scale-[1.06]">
        <Icon name={icon} className="text-[1.5rem]" />
      </div>
      <h3 className="text-[1.1875rem] mb-3">{title}</h3>
      <p className="text-[0.9375rem] leading-[1.65] flex-grow">{body}</p>
      <a href="#" className="mt-4 font-ui font-bold text-[0.875rem] text-garnet-700 inline-flex items-center gap-1.5">
        {linkText} <span className="inline-block transition-transform duration-base ease-in-out group-hover:translate-x-1">→</span>
      </a>
    </div>
  )
}
