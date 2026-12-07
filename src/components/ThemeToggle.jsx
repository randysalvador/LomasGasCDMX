import { AutoIcon, MoonIcon, SunIcon } from './Icons'

const OPTIONS = [
  { value: 'light', label: 'Modo claro', Icon: SunIcon },
  { value: 'auto', label: 'Automático (según el sistema)', Icon: AutoIcon },
  { value: 'dark', label: 'Modo oscuro', Icon: MoonIcon },
]

export default function ThemeToggle({ mode, setMode }) {
  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Tema de color">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={mode === value}
          aria-label={label}
          title={label}
          className={mode === value ? 'active' : ''}
          onClick={() => setMode(value)}
        >
          <Icon />
        </button>
      ))}
    </div>
  )
}
