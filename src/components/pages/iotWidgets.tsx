import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function IotModal({
  open,
  title,
  width = 560,
  onClose,
  footer,
  children
}: {
  open: boolean
  title: string
  width?: number
  onClose: () => void
  footer?: ReactNode
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="iot-modal-mask" onClick={onClose}>
      <div className="iot-modal" style={{ width }} onClick={(e) => e.stopPropagation()}>
        <header className="iot-modal__head">
          <b>{title}</b>
          <button className="iot-modal__close" onClick={onClose} aria-label="关闭">
            <X size={16} />
          </button>
        </header>
        <div className="iot-modal__body">{children}</div>
        {footer && <footer className="iot-modal__foot">{footer}</footer>}
      </div>
    </div>
  )
}

export function IotDrawer({
  open,
  title,
  width = 720,
  onClose,
  footer,
  children
}: {
  open: boolean
  title: string
  width?: number
  onClose: () => void
  footer?: ReactNode
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="iot-drawer-mask" onClick={onClose}>
      <div className="iot-drawer" style={{ width }} onClick={(e) => e.stopPropagation()}>
        <header className="iot-drawer__head">
          <b>{title}</b>
          <div className="iot-drawer__tools">
            {footer}
            <button className="iot-modal__close" onClick={onClose} aria-label="关闭">
              <X size={16} />
            </button>
          </div>
        </header>
        <div className="iot-drawer__body">{children}</div>
      </div>
    </div>
  )
}

export function IotField({
  label,
  required,
  hint,
  wide,
  children
}: {
  label: string
  required?: boolean
  hint?: string
  wide?: boolean
  children: ReactNode
}) {
  return (
    <label className={`iot-field${wide ? ' iot-field--wide' : ''}`}>
      <span className="iot-field__label">
        {required && <em>*</em>}
        {label}
      </span>
      <span className="iot-field__ctrl">
        {children}
        {hint && <i className="iot-field__hint">{hint}</i>}
      </span>
    </label>
  )
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement>
export function IotInput(props: InputProps) {
  return <input className="iot-input" {...props} />
}

export function IotSelect({
  options,
  placeholder,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[]; placeholder?: string }) {
  return (
    <select className="iot-input" {...props}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

export function IotTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="iot-input iot-textarea" {...props} />
}

export function IotTabs({
  tabs,
  active,
  onChange
}: {
  tabs: string[]
  active: string
  onChange: (t: string) => void
}) {
  return (
    <div className="iot-tabs">
      {tabs.map((t) => (
        <button key={t} className={`iot-tabs__item${active === t ? ' is-active' : ''}`} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}

export function IotCheckTree({
  items,
  checked,
  onToggle
}: {
  items: { label: string; children?: string[] }[]
  checked: string[]
  onToggle: (v: string) => void
}) {
  return (
    <div className="iot-tree">
      {items.map((it) => (
        <div key={it.label} className="iot-tree__group">
          <label className="iot-tree__node">
            <input type="checkbox" checked={checked.includes(it.label)} onChange={() => onToggle(it.label)} />
            <span>{it.label}</span>
          </label>
          {it.children && (
            <div className="iot-tree__children">
              {it.children.map((c) => (
                <label key={c} className="iot-tree__node">
                  <input type="checkbox" checked={checked.includes(c)} onChange={() => onToggle(c)} />
                  <span>{c}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
