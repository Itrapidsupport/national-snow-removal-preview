import { useRef, useState, type ReactNode } from 'react'

export type Field = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'select' | 'textarea'; required?: boolean; options?: string[]; autoComplete?: string; half?: boolean; hint?: string; initial?: string }

/**
 * Accessible form that never submits anywhere (design preview). Inline errors, aria-invalid, focus moves to the
 * first error, and a live status says plainly that nothing was sent.
 */
export default function PreviewForm({ fields, submit, done, children }: { fields: Field[]; submit: string; done: string; children?: ReactNode }) {
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const ref = useRef<HTMLFormElement>(null)
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const f = new FormData(ref.current!)
    const out: Record<string, string> = {}
    for (const x of fields) {
      const v = String(f.get(x.name) ?? '').trim()
      if (x.required && !v) out[x.name] = `Enter ${x.label.toLowerCase().replace(/ \(.*\)$/, '')}.`
      else if (v && x.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) out[x.name] = 'Enter an email address like name@example.com.'
      else if (v && x.type === 'tel' && v.replace(/\D/g, '').length < 10) out[x.name] = 'Enter a 10-digit phone number.'
    }
    setErrs(out)
    setSent(!Object.keys(out).length)
    if (Object.keys(out).length) ref.current!.querySelector<HTMLElement>(`[name="${Object.keys(out)[0]}"]`)?.focus()
  }
  return (
    <form ref={ref} noValidate onSubmit={onSubmit} className="grid grid-cols-2 gap-x-5 gap-y-6">
      {children}
      {fields.map((x) => {
        const id = 'f-' + x.name, err = errs[x.name]
        const common = { id, name: x.name, required: x.required, 'aria-invalid': err ? true : undefined, 'aria-describedby': err ? id + '-e' : x.hint ? id + '-h' : undefined, autoComplete: x.autoComplete }
        return (
          <div key={x.name} className={`field ${x.half ? 'col-span-2 sm:col-span-1' : 'col-span-2'}`}>
            <label htmlFor={id}>{x.label}{x.required ? '' : <span className="font-normal text-mute"> (optional)</span>}</label>
            {x.type === 'select' ? (
              <select {...common} defaultValue={x.initial || ""}><option value="" disabled>Choose one</option>{x.options!.map((o) => <option key={o}>{o}</option>)}</select>
            ) : x.type === 'textarea' ? <textarea {...common} defaultValue={x.initial} /> : <input {...common} type={x.type ?? 'text'} />}
            {x.hint && !err ? <p id={id + '-h'} className="mt-1 text-[0.875rem] text-mute">{x.hint}</p> : null}
            {err ? <p id={id + '-e'} className="err">{err}</p> : null}
          </div>
        )
      })}
      <div className="col-span-2 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn">{submit}</button>
        <p role="status" aria-live="polite" className="m-0 text-[0.95rem]">{sent ? done : ''}</p>
      </div>
    </form>
  )
}