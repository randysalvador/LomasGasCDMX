import { BUSINESS, telHref, waHref } from '../config'
import { trackClick } from '../tracking'
import { PhoneIcon, WhatsAppIcon } from './Icons'

export default function CallButtons({ compact = false }) {
  return (
    <div className={compact ? 'cta-row compact' : 'cta-row'}>
      <a className="btn btn-call" href={telHref} onClick={() => trackClick('call')}>
        <PhoneIcon />
        <span>{compact ? 'Llamar' : `Llamar ${BUSINESS.phoneDisplay}`}</span>
      </a>
      <a
        className="btn btn-wa"
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick('whatsapp')}
      >
        <WhatsAppIcon />
        <span>{compact ? 'WhatsApp' : 'Pedir por WhatsApp'}</span>
      </a>
    </div>
  )
}
