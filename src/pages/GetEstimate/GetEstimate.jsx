import { useState } from 'react'
import { Link } from 'react-router-dom'
import business from '../../data/business.js'
import styles from './GetEstimate.module.css'

const TOTAL_STEPS = 3
const PRIMARY_SERVICE_AREA = business.city

const JUNK_TYPES = [
  { id: 'furniture', label: 'Furniture', sublabel: 'Couches, mattresses, tables & more' },
  { id: 'appliances', label: 'Appliances', sublabel: 'Fridges, washers, dryers, ovens' },
  { id: 'yard', label: 'Yard & Garage', sublabel: 'Debris, tools, storage overflow' },
  { id: 'estate', label: 'Estate & Full Cleanouts', sublabel: 'Whole home, garage or storage unit' },
]

const PHONE_ALLOWED_KEYS = [
  'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
  'Tab', 'Home', 'End', 'Enter',
]

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10)
  const len = digits.length
  if (len === 0) return ''
  if (len < 4) return `(${digits}`
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

const initialForm = {
  inArea: null,
  junkType: '',
  name: '',
  phone: '',
  details: '',
}

export default function GetEstimate() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const canAdvanceStep1 = form.inArea !== null
  const canAdvanceStep2 = form.junkType !== ''
  const canSubmit = form.name.trim() !== '' && form.phone.replace(/\D/g, '').length === 10

  const handlePhoneKeyDown = (e) => {
    if (PHONE_ALLOWED_KEYS.includes(e.key)) return
    if (e.ctrlKey || e.metaKey) return
    if (!/^[0-9]$/.test(e.key)) e.preventDefault()
  }

  const handlePhonePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text')
    update('phone', formatPhone(pasted))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitted(true)
  }

  return (
    <div className={styles.page}>
      <header className={styles.miniHeader}>
        <div className={`${styles.miniHeaderInner} container`}>
          <Link to="/" className={styles.brand}>
            <img src={business.logo} alt={business.name} className={styles.brandLogo} />
          </Link>
          <a href={business.phoneHref} className={styles.phone}>{business.phone}</a>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          {!submitted && (
            <>
              <div className={styles.trustBadge}>
                <span className={styles.trustIcon} aria-hidden="true">✓</span>
                Free, No-Obligation Estimate
              </div>

              <div className={styles.progressWrap}>
                <div className={styles.progressBar}>
                  {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                    <div
                      key={i}
                      className={`${styles.progressSeg} ${i < step ? styles.progressSegActive : ''}`}
                    />
                  ))}
                </div>
                <span className={styles.srOnly}>
                  Step {step} of {TOTAL_STEPS}
                </span>
              </div>
            </>
          )}

          <div className={styles.wizardCard}>
            {submitted ? (
              <div className={styles.confirm}>
                <div
                  className={styles.trustIcon}
                  style={{ width: 60, height: 60, fontSize: '1.6rem', margin: '0 auto 20px' }}
                  aria-hidden="true"
                >
                  ✓
                </div>
                <h1 className={styles.confirmTitle}>Got It, {form.name.split(' ')[0]}!</h1>
                <p className={styles.confirmText}>
                  {business.name} will call you at {form.phone} shortly to
                  confirm your free estimate and schedule your haul.
                </p>
                <Link to="/" className="btn btn-secondary">Back to Home</Link>
              </div>
            ) : (
              <div className={styles.stepBody}>
                {step === 1 && (
                  <>
                    <h1 className={styles.stepTitle}>Are You In Our Service Area?</h1>
                    <p className={styles.stepSub}>
                      We proudly serve {PRIMARY_SERVICE_AREA} and nearby areas.
                    </p>

                    <div className={styles.optionRow}>
                      <button
                        type="button"
                        className={`${styles.wizardOption} ${form.inArea === true ? styles.wizardOptionSelected : ''}`}
                        onClick={() => update('inArea', true)}
                      >
                        <span className={styles.wizardOptionTop}>
                          <span
                            className={`${styles.checkbox} ${form.inArea === true ? styles.checkboxChecked : ''}`}
                            aria-hidden="true"
                          >
                            {form.inArea === true ? '✓' : ''}
                          </span>
                          <span className={styles.optionLabel}>Yes</span>
                        </span>
                        <span className={styles.optionSublabel}>I'm in the {PRIMARY_SERVICE_AREA} area</span>
                      </button>

                      <button
                        type="button"
                        className={`${styles.wizardOption} ${form.inArea === false ? styles.wizardOptionSelected : ''}`}
                        onClick={() => update('inArea', false)}
                      >
                        <span className={styles.wizardOptionTop}>
                          <span
                            className={`${styles.checkbox} ${form.inArea === false ? styles.checkboxChecked : ''}`}
                            aria-hidden="true"
                          >
                            {form.inArea === false ? '✓' : ''}
                          </span>
                          <span className={styles.optionLabel}>No</span>
                        </span>
                        <span className={styles.optionSublabel}>I'm further away</span>
                      </button>
                    </div>

                    {form.inArea === false && (
                      <div className={styles.tripFeeNotice}>
                        We may still be able to help! A trip fee may apply outside
                        our standard service area — we'll confirm pricing before
                        anything is scheduled.
                      </div>
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    <h1 className={styles.stepTitle}>What Are You Getting Rid Of?</h1>
                    <p className={styles.stepSub}>Select the option that fits best.</p>

                    <div className={`${styles.optionRow} ${styles.junkGrid}`}>
                      {JUNK_TYPES.map((t) => {
                        const selected = form.junkType === t.id
                        return (
                          <button
                            key={t.id}
                            type="button"
                            className={`${styles.wizardOption} ${selected ? styles.wizardOptionSelected : ''}`}
                            onClick={() => update('junkType', t.id)}
                          >
                            <span className={styles.wizardOptionTop}>
                              <span
                                className={`${styles.checkbox} ${selected ? styles.checkboxChecked : ''}`}
                                aria-hidden="true"
                              >
                                {selected ? '✓' : ''}
                              </span>
                              <span className={styles.optionLabel}>{t.label}</span>
                            </span>
                            <span className={styles.optionSublabel}>{t.sublabel}</span>
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit}>
                    <h1 className={styles.stepTitle}>Almost There</h1>
                    <p className={styles.stepSub}>Tell us how to reach you.</p>

                    <div className={styles.formFields}>
                      <label className={styles.label}>
                        Full Name
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          className={styles.input}
                          placeholder="Jane Smith"
                        />
                      </label>

                      <label className={styles.label}>
                        Phone Number
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => update('phone', formatPhone(e.target.value))}
                          onKeyDown={handlePhoneKeyDown}
                          onPaste={handlePhonePaste}
                          className={styles.input}
                          placeholder="(949) 555-0123"
                          inputMode="numeric"
                        />
                      </label>

                      <label className={styles.label}>
                        Job Details
                        <textarea
                          value={form.details}
                          onChange={(e) => update('details', e.target.value)}
                          className={styles.textarea}
                          placeholder="Tell us what needs to go, roughly how much, and where it's located."
                          rows={4}
                        />
                      </label>
                    </div>
                  </form>
                )}

                <div className={styles.wizardCardFooter}>
                  {step > 1 ? (
                    <button type="button" className={styles.backBtn} onClick={() => setStep((s) => s - 1)}>
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < TOTAL_STEPS && (
                    <button
                      type="button"
                      className={styles.nextBtn}
                      disabled={step === 1 ? !canAdvanceStep1 : !canAdvanceStep2}
                      onClick={() => setStep((s) => s + 1)}
                    >
                      Next
                    </button>
                  )}

                  {step === TOTAL_STEPS && (
                    <button
                      type="button"
                      className={styles.nextBtn}
                      disabled={!canSubmit}
                      onClick={handleSubmit}
                    >
                      Get Your Quote
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
