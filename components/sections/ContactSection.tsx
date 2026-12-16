'use client'

import { useActionState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { submitContact, type ContactState } from '@/app/[locale]/nous-joindre/actions'

const PHOTO = '/automne/allee-pins.jpg'

export default function ContactSection() {
  const t = useTranslations('pages.contact')
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, null)

  return (
    <div className="min-h-screen pt-[72px] grid grid-cols-1 lg:grid-cols-2 bg-white">

      {/* ── Photo ───────────────────────────────────────── */}
      <div className="relative hidden lg:block m-6 mr-0 rounded-[24px] overflow-hidden bg-stage">
        <Image
          src={PHOTO}
          alt=""
          fill
          className="object-cover object-center"
          sizes="50vw"
          priority
        />
      </div>

      {/* ── Formulaire ──────────────────────────────────── */}
      <div className="bg-white flex flex-col justify-center px-5 lg:px-16 py-12 lg:py-20">
        <div className="max-w-[520px] w-full mx-auto">

          {/* Eyebrow */}
          <p className="eyebrow mb-4">
            {t('eyebrow')}
          </p>

          {/* Titre */}
          <h1
            className="font-display text-ink whitespace-pre-line mb-6"
            style={{ fontSize: 'clamp(38px, 4.6vw, 68px)', lineHeight: 1.04 }}
          >
            {t('title')}
          </h1>

          {/* Notice SAV */}
          <p className="font-sans text-[16px] text-muted leading-[1.65] mb-10 bg-stage rounded-[16px] px-5 py-4">
            {t('notice')}
          </p>

          {/* Succès */}
          {state?.success ? (
            <div className="bg-stage rounded-[20px] p-8" role="status">
              <p className="font-display text-ink text-[24px] mb-2">
                {t('success_title')}
              </p>
              <p className="font-sans text-[17px] text-muted leading-[1.7]">
                {t('success_msg')}
              </p>
            </div>
          ) : (
            <form action={action} className="flex flex-col gap-6">

              {/* Erreur globale */}
              {state?.error && (
                <p role="alert" className="font-sans text-[16px] font-semibold text-red-700 bg-red-50 rounded-[12px] px-4 py-3">
                  {t('error_msg')}
                </p>
              )}

              <Field label={t('name')} name="name" type="text" required />
              <Field label={t('email')} name="email" type="email" required />
              <Field label={t('phone')} name="phone" type="tel" />
              <Field label={t('message')} name="message" type="textarea" required />

              <button
                type="submit"
                disabled={pending}
                className="btn btn-primary mt-2 !min-h-[58px] !text-[17px] disabled:opacity-50"
              >
                {pending ? '…' : t('submit')}
                {!pending && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  )
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string
  name: string
  type: 'text' | 'email' | 'tel' | 'textarea'
  required?: boolean
}) {
  const base =
    'w-full bg-white border-[1.5px] border-ink/30 rounded-[12px] font-sans text-[17px] text-ink px-4 py-3.5 min-h-[54px] focus:border-orange-deep transition-colors duration-150 resize-y'

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={`contact-${name}`} className="font-sans text-[16px] font-semibold text-ink">
        {label}{required && <span className="text-orange-deep ml-1" aria-hidden="true">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea id={`contact-${name}`} name={name} rows={5} required={required} className={base} />
      ) : (
        <input id={`contact-${name}`} type={type} name={name} required={required} className={base} />
      )}
    </div>
  )
}
