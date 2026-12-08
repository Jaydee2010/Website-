import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BOOKING_UNIT_OPTIONS } from '../data/properties';
import { buildWhatsAppHref } from '../data/site';
import { Reveal } from './Reveal';

interface BookingFormProps {
  selectedUnit: string;
  onUnitChange: (unit: string) => void;
  submitAreaRef: React.RefObject<HTMLDivElement | null>;
}

interface FormValues {
  fullName: string;
  phone: string;
  unitType: string;
  inspectionDate: string;
  notes: string;
  honeypot: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  unitType?: string;
  inspectionDate?: string;
}

function validatePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  // Nigerian local or +234 format: 0[789][01]xxxxxxxx or +234[789][01]xxxxxxxx
  const nigeriaPattern = /^(?:\+234|0)[789][01]\d{8}$/;
  // Diaspora international format: + followed by 8 to 15 digits
  const intlPattern = /^\+\d{8,15}$/;
  return nigeriaPattern.test(cleaned) || intlPattern.test(cleaned);
}

export const BookingForm: React.FC<BookingFormProps> = ({
  selectedUnit,
  onUnitChange,
  submitAreaRef,
}) => {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const waFallbackLinkRef = useRef<HTMLAnchorElement | null>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    unitType: selectedUnit || BOOKING_UNIT_OPTIONS[0],
    inspectionDate: '',
    notes: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedFirstName, setSubmittedFirstName] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedUnit) {
      setValues((prev) => ({ ...prev, unitType: selectedUnit }));
    }
  }, [selectedUnit]);

  const buildBookingMessage = (v: FormValues) => {
    const lines = [
      'Good day Arievegold Concept, I would like to book a site inspection.',
      `Name: ${v.fullName.trim() || '[Not provided]'}`,
      `Phone / WhatsApp: ${v.phone.trim() || '[Not provided]'}`,
      `Preferred Unit: ${v.unitType}`,
      `Preferred Date: ${v.inspectionDate || '[Flexible]'}`,
    ];
    if (v.notes.trim()) {
      lines.push(`Notes: ${v.notes.trim()}`);
    }
    return lines.join('\n');
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Enter your full name (at least 2 characters).';
    }
    if (!validatePhone(values.phone)) {
      next.phone =
        'Enter a valid Nigerian number (e.g. 0806 399 0094 or +2348063990094) or international number (+ followed by 8–15 digits).';
    }
    if (!values.unitType) {
      next.unitType = 'Select a preferred estate or unit type.';
    }
    if (!values.inspectionDate) {
      next.inspectionDate = 'Choose a preferred inspection date.';
    } else if (values.inspectionDate < todayIso) {
      next.inspectionDate = 'Inspection date cannot be in the past.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    // Honeypot check: silently succeed for bots without submitting
    if (values.honeypot.trim() !== '') {
      setSubmittedFirstName(values.fullName.trim().split(/\s+/)[0] || 'Guest');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setShakeKey((k) => k + 1);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
    const firstName = values.fullName.trim().split(/\s+/)[0] || 'there';

    try {
      if (endpoint && endpoint.trim().length > 0) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            fullName: values.fullName.trim(),
            phone: values.phone.trim(),
            unitType: values.unitType,
            inspectionDate: values.inspectionDate,
            notes: values.notes.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setSubmittedFirstName(firstName);
      } else {
        // Fallback: open WhatsApp with prefilled message via anchor click & transition to success state
        if (waFallbackLinkRef.current) {
          waFallbackLinkRef.current.href = buildWhatsAppHref(buildBookingMessage(values));
          waFallbackLinkRef.current.click();
        }
        setSubmittedFirstName(firstName);
      }
    } catch {
      setSubmitError(
        'We could not submit the form automatically. Please use the WhatsApp button below to send your request directly.'
      );
      setShakeKey((k) => k + 1);
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorList = Object.entries(errors).filter(([, msg]) => Boolean(msg));
  const whatsappDirectHref = buildWhatsAppHref(buildBookingMessage(values));

  return (
    <section
      id="booking"
      className="scroll-mt-24 bg-[#FBF8F2] text-[#14110F] py-[72px] sm:py-[120px] lg:py-[156px] border-t border-[#DDD5C6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column Context */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow-label text-[#7A5714] mb-4">
                REF. AC-06B · INSPECTION &amp; BRIEFING
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light leading-[1.08] text-[#14110F]">
                Book a site{' '}
                <em className="italic font-normal text-[#7A5714]">
                  inspection
                </em>{' '}
                or request plans
              </h2>
              <p className="mt-6 text-[#4A4540] text-base sm:text-[17px] leading-[1.65] max-w-md">
                Pick a unit type and preferred date. Our Abuja site desk confirms morning or afternoon slots directly, or arranges a live video walkthrough for diaspora buyers.
              </p>

              <dl className="mt-8 border-t border-[#DDD5C6] divide-y divide-[#DDD5C6] max-w-md">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="eyebrow-label text-[#4A4540]">DIRECT DESK</dt>
                  <dd className="text-sm font-medium text-[#14110F] tabular-nums">
                    0806 399 0094
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="eyebrow-label text-[#4A4540]">VIEWING FORMAT</dt>
                  <dd className="text-sm font-medium text-[#14110F]">
                    On-site or live video
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* Right Column Form / Success State */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <div className="bg-[#F4EFE6] border border-[#DDD5C6] rounded-[2px] p-6 sm:p-10">
                <div aria-live="polite" className="sr-only">
                  {submittedFirstName
                    ? `Thank you, ${submittedFirstName}. Your site inspection request has been prepared.`
                    : ''}
                </div>

                {submittedFirstName ? (
                  <div className="py-8 sm:py-12 text-center max-w-lg mx-auto">
                    {/* Animated SVG Checkmark Draw */}
                    <svg
                      viewBox="0 0 64 64"
                      fill="none"
                      aria-hidden="true"
                      className="w-16 h-16 mx-auto mb-6"
                    >
                      <circle
                        cx="32"
                        cy="32"
                        r="30"
                        stroke="#12332B"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M19 33L28 42L46 23"
                        stroke="#B8893B"
                        strokeWidth="2.2"
                        strokeLinecap="square"
                        className="animate-check-draw"
                      />
                    </svg>

                    <p className="eyebrow-label text-[#7A5714] mb-3">
                      REQUEST RECORDED
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#14110F]">
                      Thank you, {submittedFirstName}.
                    </h3>
                    <p className="mt-4 text-base text-[#4A4540] leading-[1.65]">
                      Thank you, {submittedFirstName}. We have your request and will confirm your inspection slot shortly. If it is urgent, message us on WhatsApp.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a
                        href={whatsappDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-[#12332B] hover:bg-[#14110F] text-[#F4EFE6] font-medium text-sm px-6 py-3.5 min-h-[48px] rounded-[2px] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Message us on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedFirstName(null);
                          setValues((prev) => ({
                            ...prev,
                            fullName: '',
                            phone: '',
                            inspectionDate: '',
                            notes: '',
                          }));
                        }}
                        className="link-underline text-sm font-medium text-[#7A5714] py-2 cursor-pointer"
                      >
                        Send another request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    key={shakeKey}
                    onSubmit={handleSubmit}
                    noValidate
                    className={shakeKey > 0 && errorList.length > 0 ? 'animate-shake' : ''}
                  >
                    {/* Accessible Error Summary */}
                    {errorList.length > 0 && (
                      <div
                        role="alert"
                        className="mb-6 border border-[#A4492B] bg-[#FBF8F2] p-4 rounded-[2px]"
                      >
                        <p className="eyebrow-label text-[#A4492B] mb-2">
                          PLEASE CHECK THE FOLLOWING FIELDS
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-[#14110F]">
                          {errorList.map(([field, msg]) => (
                            <li key={field}>{msg}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="mb-6 border border-[#A4492B] bg-[#FBF8F2] p-4 text-sm text-[#A4492B]"
                      >
                        {submitError}
                      </div>
                    )}

                    {/* Hidden Honeypot for Spam */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">Leave this blank</label>
                      <input
                        id="companyWebsite"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.honeypot}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      {/* Full Name */}
                      <div className="relative pt-4">
                        <input
                          id="booking-full-name"
                          name="fullName"
                          type="text"
                          required
                          placeholder=" "
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                          value={values.fullName}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, fullName: e.target.value }));
                            if (errors.fullName) {
                              setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }
                          }}
                          className="peer w-full bg-transparent border-b border-[#DDD5C6] py-2.5 text-base text-[#14110F] focus:outline-none"
                        />
                        <label
                          htmlFor="booking-full-name"
                          className="pointer-events-none absolute left-0 top-6 text-sm text-[#4A4540] transition-all duration-200 peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-[0.12em] peer-focus:uppercase peer-focus:text-[#7A5714] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:uppercase"
                        >
                          Full Name
                        </label>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none block h-[1.5px] w-full bg-[#B8893B] scale-x-0 origin-left transition-transform duration-200 peer-focus:scale-x-100 -mt-[1px]"
                        />
                        {errors.fullName && (
                          <p id="error-full-name" className="mt-1.5 text-xs text-[#A4492B]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* WhatsApp / Phone Number */}
                      <div className="relative pt-4">
                        <input
                          id="booking-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder=" "
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : 'hint-phone'}
                          value={values.phone}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          className="peer w-full bg-transparent border-b border-[#DDD5C6] py-2.5 text-base text-[#14110F] tabular-nums focus:outline-none"
                        />
                        <label
                          htmlFor="booking-phone"
                          className="pointer-events-none absolute left-0 top-6 text-sm text-[#4A4540] transition-all duration-200 peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-[0.12em] peer-focus:uppercase peer-focus:text-[#7A5714] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:uppercase"
                        >
                          WhatsApp / Phone Number
                        </label>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none block h-[1.5px] w-full bg-[#B8893B] scale-x-0 origin-left transition-transform duration-200 peer-focus:scale-x-100 -mt-[1px]"
                        />
                        {errors.phone ? (
                          <p id="error-phone" className="mt-1.5 text-xs text-[#A4492B]">
                            {errors.phone}
                          </p>
                        ) : (
                          <p id="hint-phone" className="mt-1.5 text-xs text-[#4A4540]">
                            Nigerian (080..., +234...) or international (+...)
                          </p>
                        )}
                      </div>

                      {/* Preferred Estate or Unit Type */}
                      <div className="relative pt-4">
                        <label
                          htmlFor="booking-unit"
                          className="block eyebrow-label text-[#7A5714] mb-1"
                        >
                          Preferred Estate or Unit Type
                        </label>
                        <select
                          id="booking-unit"
                          name="unitType"
                          aria-invalid={Boolean(errors.unitType)}
                          aria-describedby={errors.unitType ? 'error-unit' : undefined}
                          value={values.unitType}
                          onChange={(e) => {
                            const val = e.target.value;
                            setValues((prev) => ({ ...prev, unitType: val }));
                            onUnitChange(val);
                            if (errors.unitType) {
                              setErrors((prev) => ({ ...prev, unitType: undefined }));
                            }
                          }}
                          className="peer w-full bg-transparent border-b border-[#DDD5C6] py-2.5 text-base text-[#14110F] focus:outline-none cursor-pointer"
                        >
                          {BOOKING_UNIT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none block h-[1.5px] w-full bg-[#B8893B] scale-x-0 origin-left transition-transform duration-200 peer-focus:scale-x-100 -mt-[1px]"
                        />
                        {errors.unitType && (
                          <p id="error-unit" className="mt-1.5 text-xs text-[#A4492B]">
                            {errors.unitType}
                          </p>
                        )}
                      </div>

                      {/* Preferred Inspection Date */}
                      <div className="relative pt-4">
                        <label
                          htmlFor="booking-date"
                          className="block eyebrow-label text-[#7A5714] mb-1"
                        >
                          Preferred Inspection Date
                        </label>
                        <input
                          id="booking-date"
                          name="inspectionDate"
                          type="date"
                          min={todayIso}
                          required
                          aria-invalid={Boolean(errors.inspectionDate)}
                          aria-describedby={errors.inspectionDate ? 'error-date' : undefined}
                          value={values.inspectionDate}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              inspectionDate: e.target.value,
                            }));
                            if (errors.inspectionDate) {
                              setErrors((prev) => ({
                                ...prev,
                                inspectionDate: undefined,
                              }));
                            }
                          }}
                          className="peer w-full bg-transparent border-b border-[#DDD5C6] py-2.5 text-base text-[#14110F] tabular-nums focus:outline-none"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none block h-[1.5px] w-full bg-[#B8893B] scale-x-0 origin-left transition-transform duration-200 peer-focus:scale-x-100 -mt-[1px]"
                        />
                        {errors.inspectionDate && (
                          <p id="error-date" className="mt-1.5 text-xs text-[#A4492B]">
                            {errors.inspectionDate}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Notes / Questions */}
                    <div className="relative pt-6 mt-4">
                      <textarea
                        id="booking-notes"
                        name="notes"
                        rows={3}
                        placeholder=" "
                        value={values.notes}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        className="peer w-full bg-transparent border-b border-[#DDD5C6] py-2.5 text-base text-[#14110F] resize-y focus:outline-none"
                      />
                      <label
                        htmlFor="booking-notes"
                        className="pointer-events-none absolute left-0 top-8 text-sm text-[#4A4540] transition-all duration-200 peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:tracking-[0.12em] peer-focus:uppercase peer-focus:text-[#7A5714] peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:uppercase"
                      >
                        Notes / Questions (e.g. live video time zone)
                      </label>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none block h-[1.5px] w-full bg-[#B8893B] scale-x-0 origin-left transition-transform duration-200 peer-focus:scale-x-100 -mt-[1px]"
                      />
                    </div>

                    {/* Submit & WhatsApp Secondary Action */}
                    <div
                      ref={submitAreaRef}
                      className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
                    >
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex items-center justify-center gap-3 bg-[#12332B] hover:bg-[#14110F] active:scale-[0.98] disabled:opacity-50 text-[#F4EFE6] font-medium text-sm sm:text-base px-6 py-3.5 min-h-[48px] rounded-[2px] transition-all duration-200 cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {isSubmitting ? 'Sending request...' : 'Request Inspection Slot'}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={whatsappDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center justify-center gap-2 text-sm font-medium text-[#7A5714] hover:text-[#14110F] min-h-[44px] py-2 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Send via WhatsApp instead</span>
                      </a>

                      {/* Programmatic WhatsApp fallback link when VITE_FORM_ENDPOINT is unset */}
                      <a
                        ref={waFallbackLinkRef}
                        href={whatsappDirectHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sr-only"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
