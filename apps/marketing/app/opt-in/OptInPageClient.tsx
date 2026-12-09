"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useToast } from "../hooks/useToast";
import { ToastContainer } from "../components/ui/Toast";

/** Race a mutation against a 15s timeout (A1/A3 fix, 2026-11-21) so a
 * stalled call can never leave a button stuck on its busy label. */
function withTimeout<T>(promise: Promise<T>): Promise<T> {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(
      () =>
        reject(
          new Error(
            "The request timed out — please try again, or email contact@forhemit.com.",
          ),
        ),
      15000,
    ),
  );
  return Promise.race([promise, timeout]);
}

function ConsentCheckbox({
  id,
  checked,
  onChange,
  title,
  description,
}: {
  id: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description: string;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3.5 rounded-token border border-line bg-ground p-4 transition-colors hover:border-action focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-action"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-token border border-linestrong bg-surface text-onaction transition-colors peer-checked:border-action peer-checked:bg-actionbg"
      >
        {checked && (
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2.5 8.5l3.5 3.5 7-8"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="flex flex-col gap-0.5">
        <strong className="font-body text-small font-semibold text-dsink">
          {title}
        </strong>
        <span className="font-body text-caption leading-relaxed text-bodytext">
          {description}
        </span>
      </span>
    </label>
  );
}

/** Opt-out form — extracted to reduce main component verbosity */
function OptOutForm({
  withdrawEmail,
  setWithdrawEmail,
  withdrawPhone,
  setWithdrawPhone,
  withdrawTypes,
  handleWithdrawTypeChange,
  isWithdrawing,
  handleWithdraw,
  handlePhoneChange,
  withdrawSuccess,
  withdrawError,
}: {
  withdrawEmail: string;
  setWithdrawEmail: (v: string) => void;
  withdrawPhone: string;
  setWithdrawPhone: (v: string) => void;
  withdrawTypes: { email: boolean; sms: boolean; phone: boolean };
  handleWithdrawTypeChange: (key: "email" | "sms" | "phone") => void;
  isWithdrawing: boolean;
  handleWithdraw: (e: React.FormEvent) => void;
  handlePhoneChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (v: string) => void,
  ) => void;
  withdrawSuccess: string | null;
  withdrawError: { field?: "contact" | "types"; message: string } | null;
}) {
  return (
    <form onSubmit={handleWithdraw} noValidate className="mt-6 space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="withdraw-email"
            className="font-body text-small font-semibold text-dsink"
          >
            Email Address
          </label>
          <input
            type="email"
            id="withdraw-email"
            value={withdrawEmail}
            onChange={(e) => setWithdrawEmail(e.target.value)}
            placeholder="your@email.com"
            aria-invalid={withdrawError?.field === "contact" ? true : undefined}
            aria-describedby={
              withdrawError ? "withdraw-form-error" : undefined
            }
            className="w-full rounded-token border border-linestrong bg-ground px-4 py-3 font-body text-small text-dsink placeholder:text-dsmuted focus-visible:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="withdraw-phone"
            className="font-body text-small font-semibold text-dsink"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="withdraw-phone"
            value={withdrawPhone}
            onChange={(e) => handlePhoneChange(e, setWithdrawPhone)}
            placeholder="(510) 405-4330"
            maxLength={14}
            aria-invalid={withdrawError?.field === "contact" ? true : undefined}
            aria-describedby={
              withdrawError ? "withdraw-form-error" : undefined
            }
            className="w-full rounded-token border border-linestrong bg-ground px-4 py-3 font-body text-small text-dsink placeholder:text-dsmuted focus-visible:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          />
        </div>
      </div>

      <fieldset className="space-y-3 border-0 p-0">
        <legend className="font-body text-small font-semibold text-dsink">
          Select communication types to opt out of:
        </legend>
        <div className="space-y-3 pt-1">
          <ConsentCheckbox
            id="withdraw-type-email"
            checked={withdrawTypes.email}
            onChange={() => handleWithdrawTypeChange("email")}
            title="Email Communications"
            description="Unsubscribe from all marketing and promotional emails"
          />
          <ConsentCheckbox
            id="withdraw-type-sms"
            checked={withdrawTypes.sms}
            onChange={() => handleWithdrawTypeChange("sms")}
            title="SMS/Text Messages"
            description="Stop receiving text messages (you can also reply STOP to any message)"
          />
          <ConsentCheckbox
            id="withdraw-type-phone"
            checked={withdrawTypes.phone}
            onChange={() => handleWithdrawTypeChange("phone")}
            title="Phone Calls"
            description="Opt out of marketing and promotional phone calls"
          />
        </div>
      </fieldset>

      {withdrawError && (
        <p
          id="withdraw-form-error"
          role="alert"
          className="font-body text-small font-semibold text-error"
        >
          {withdrawError.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isWithdrawing}
        className="inline-flex items-center justify-center rounded-token border border-linestrong bg-transparent px-7 py-3.5 font-body text-copy font-semibold text-dsink transition-colors hover:border-action hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:cursor-wait disabled:opacity-60"
      >
        {isWithdrawing ? "Processing..." : "Opt Out of Selected Communications"}
      </button>

      {withdrawSuccess && (
        <div
          role="status"
          className="rounded-token border border-line bg-band p-4 font-body text-small text-dsink"
        >
          <p>{withdrawSuccess}</p>
        </div>
      )}
    </form>
  );
}

export function OptInPageClient() {
  const { toasts, removeToast, success, error: showError } = useToast();
  // A3 fix (2026-11-21): these forms were a simulation — nothing was
  // saved and no email was sent. They now call the real
  // communicationPreferences mutations.
  const submitPreferences = useMutation(api.communicationPreferences.submit);
  const withdrawPreferences = useMutation(
    api.communicationPreferences.withdraw,
  );
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [withdrawSuccess, setWithdrawSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<{
    field?: "email" | "phone" | "consents";
    message: string;
  } | null>(null);
  const [withdrawError, setWithdrawError] = useState<{
    field?: "contact" | "types";
    message: string;
  } | null>(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consents, setConsents] = useState({
    marketingEmail: false,
    marketingSms: false,
    educational: false,
    opportunities: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Withdrawal form state
  const [withdrawEmail, setWithdrawEmail] = useState("");
  const [withdrawPhone, setWithdrawPhone] = useState("");
  const [withdrawTypes, setWithdrawTypes] = useState({
    email: false,
    sms: false,
    phone: false,
  });
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const handleConsentChange = (key: keyof typeof consents) => {
    setConsents((prev) => ({ ...prev, [key]: !prev[key] }));
    setSubmitError(null);
  };

  const handleWithdrawTypeChange = (key: keyof typeof withdrawTypes) => {
    setWithdrawTypes((prev) => ({ ...prev, [key]: !prev[key] }));
    setWithdrawError(null);
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6)
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handlePhoneChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void,
  ) => {
    const formatted = formatPhoneNumber(e.target.value);
    setter(formatted);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      const msg = trimmedEmail
        ? "Please enter a valid email address"
        : "Please enter your email address";
      setSubmitError({ field: "email", message: msg });
      showError(msg);
      return;
    }

    if (
      consents.marketingSms &&
      (!phone.trim() || phone.replace(/\D/g, "").length !== 10)
    ) {
      const msg = phone.trim()
        ? "Please enter a valid 10-digit phone number to receive SMS messages"
        : "Please enter your phone number to receive SMS messages";
      setSubmitError({ field: "phone", message: msg });
      showError(msg);
      return;
    }

    if (
      !consents.marketingEmail &&
      !consents.marketingSms &&
      !consents.educational &&
      !consents.opportunities
    ) {
      const msg = "Please select at least one type of communication";
      setSubmitError({ field: "consents", message: msg });
      showError(msg);
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(null);

    try {
      await withTimeout(
        submitPreferences({
          email: email.trim().toLowerCase(),
          phone: phone.trim() || undefined,
          marketingEmail: consents.marketingEmail,
          marketingSms: consents.marketingSms,
          educational: consents.educational,
          opportunities: consents.opportunities,
          sourcePage: "/opt-in",
        }),
      );

      // Persistent on-page confirmation (not toast-only): this line
      // stays visible after the toast dismisses.
      setSubmitSuccess("Thank you! Your preferences have been saved.");
      success("Thank you! Your preferences have been saved.");
      setEmail("");
      setPhone("");
      setConsents({
        marketingEmail: false,
        marketingSms: false,
        educational: false,
        opportunities: false,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong saving your preferences. Please try again.";
      setSubmitError({ message: msg });
      showError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawError(null);

    const trimmedWithdrawEmail = withdrawEmail.trim();
    const trimmedWithdrawPhone = withdrawPhone.trim();
    if (!trimmedWithdrawEmail && !trimmedWithdrawPhone) {
      const msg = "Please enter your email or phone number to opt out";
      setWithdrawError({ field: "contact", message: msg });
      showError(msg);
      return;
    }

    if (
      trimmedWithdrawEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedWithdrawEmail)
    ) {
      const msg = "Please enter a valid email address";
      setWithdrawError({ field: "contact", message: msg });
      showError(msg);
      return;
    }

    if (
      trimmedWithdrawPhone &&
      trimmedWithdrawPhone.replace(/\D/g, "").length !== 10
    ) {
      const msg = "Please enter a valid 10-digit phone number";
      setWithdrawError({ field: "contact", message: msg });
      showError(msg);
      return;
    }

    if (!withdrawTypes.email && !withdrawTypes.sms && !withdrawTypes.phone) {
      const msg = "Please select at least one communication type to opt out of";
      setWithdrawError({ field: "types", message: msg });
      showError(msg);
      return;
    }

    setIsWithdrawing(true);
    setWithdrawSuccess(null);

    try {
      await withTimeout(
        withdrawPreferences({
          email: withdrawEmail.trim().toLowerCase() || undefined,
          phone: withdrawPhone.trim() || undefined,
          optOutEmail: withdrawTypes.email,
          optOutSms: withdrawTypes.sms,
          optOutPhone: withdrawTypes.phone,
          sourcePage: "/opt-in",
        }),
      );

      const message =
        "Opt-out request received. You will be removed from the selected communications within 10 business days.";
      setWithdrawSuccess(message);
      success(message);
      setWithdrawEmail("");
      setWithdrawPhone("");
      setWithdrawTypes({ email: false, sms: false, phone: false });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong recording your opt-out. Please try again.";
      setWithdrawError({ message: msg });
      showError(msg);
    } finally {
      setIsWithdrawing(false);
    }
  };

  return (
    <div className="bg-ground font-body text-dsink">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <main id="main" tabIndex={-1} data-module="legal-opt-in">
        <section className="border-b border-line bg-ground py-14 sm:py-20">
          <div className="mx-auto w-full max-w-prose px-5 sm:px-8">
            <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
              Preferences
            </p>
            <h1 className="mt-4 font-body text-section font-semibold leading-tight tracking-headline text-dsink">
              Communication Preferences
            </h1>
            <p className="mt-3 font-body text-lede leading-relaxed text-bodytext">
              Manage your consent and stay connected
            </p>
          </div>
        </section>

        <section className="bg-ground py-12 sm:py-16">
          <div className="mx-auto w-full max-w-prose space-y-12 px-5 sm:px-8">
            {/* Opt-In Form */}
            <div className="rounded-token border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-body text-subhead font-semibold tracking-headline text-dsink">
                Subscribe to Updates
              </h2>
              <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
                Stay informed about employee ownership strategies, ESOP insights,
                and opportunities to connect with Forhemit PBC.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-body text-small font-semibold text-dsink"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubmitError(null);
                      }}
                      placeholder="your@email.com"
                      required
                      aria-invalid={
                        submitError?.field === "email" ? true : undefined
                      }
                      aria-describedby={
                        submitError ? "opt-in-form-error" : undefined
                      }
                      className="w-full rounded-token border border-linestrong bg-ground px-4 py-3 font-body text-small text-dsink placeholder:text-dsmuted focus-visible:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="font-body text-small font-semibold text-dsink"
                    >
                      Phone Number (for SMS)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => {
                        handlePhoneChange(e, setPhone);
                        setSubmitError(null);
                      }}
                      placeholder="(510) 405-4330"
                      maxLength={14}
                      aria-invalid={
                        submitError?.field === "phone" ? true : undefined
                      }
                      aria-describedby={
                        submitError ? "opt-in-form-error" : undefined
                      }
                      className="w-full rounded-token border border-linestrong bg-ground px-4 py-3 font-body text-small text-dsink placeholder:text-dsmuted focus-visible:border-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                    />
                  </div>
                </div>

                <fieldset className="space-y-3 border-0 p-0">
                  <legend className="sr-only">
                    Communication consent options
                  </legend>
                  <ConsentCheckbox
                    id="consent-marketing-email"
                    checked={consents.marketingEmail}
                    onChange={() => handleConsentChange("marketingEmail")}
                    title="Email Marketing"
                    description="Updates about Forhemit services, events, and announcements"
                  />
                  <ConsentCheckbox
                    id="consent-marketing-sms"
                    checked={consents.marketingSms}
                    onChange={() => handleConsentChange("marketingSms")}
                    title="SMS/Text Messages"
                    description="Appointment reminders, updates, and notifications via text message"
                  />
                  <ConsentCheckbox
                    id="consent-educational"
                    checked={consents.educational}
                    onChange={() => handleConsentChange("educational")}
                    title="Educational Content"
                    description="ESOP guides, industry insights, and succession planning resources"
                  />
                  <ConsentCheckbox
                    id="consent-opportunities"
                    checked={consents.opportunities}
                    onChange={() => handleConsentChange("opportunities")}
                    title="Opportunities"
                    description="Career openings, partnership opportunities, and investment updates"
                  />
                </fieldset>

                {/* SMS Disclosure */}
                {consents.marketingSms && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-token border border-line bg-band p-4 font-body text-caption leading-relaxed text-bodytext"
                  >
                    <p>
                      <strong className="text-dsink">SMS Consent:</strong> By
                      checking this box, you consent to receive text messages
                      from Forhemit PBC. Message and data rates may apply.
                      Message frequency varies. Reply STOP to opt out at any
                      time. Reply HELP for assistance. See our{" "}
                      <Link
                        href="/privacy"
                        className="text-action underline underline-offset-4 hover:opacity-80"
                      >
                        Privacy Policy
                      </Link>{" "}
                      for more information.
                    </p>
                  </div>
                )}

                {submitError && (
                  <p
                    id="opt-in-form-error"
                    role="alert"
                    className="font-body text-small font-semibold text-error"
                  >
                    {submitError.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-token bg-actionbg px-7 py-3.5 font-body text-copy font-semibold text-onaction transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action disabled:cursor-wait disabled:opacity-60"
                >
                  {isSubmitting ? "Saving..." : "Update Preferences"}
                </button>

                {submitSuccess && (
                  <div
                    role="status"
                    className="rounded-token border border-line bg-band p-4 font-body text-small text-dsink"
                  >
                    <p>{submitSuccess}</p>
                  </div>
                )}
              </form>

              <p className="mt-6 border-t border-line pt-5 font-body text-caption leading-relaxed text-dsmuted">
                By subscribing, you agree to our{" "}
                <Link
                  href="/privacy"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  Terms of Service
                </Link>
                . You can withdraw consent at any time.
              </p>
            </div>

            {/* Opt-Out Section */}
            <div className="rounded-token border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-body text-subhead font-semibold tracking-headline text-dsink">
                Withdraw Consent / Opt Out
              </h2>
              <p className="mt-3 font-body text-copy leading-relaxed text-bodytext">
                No longer wish to receive communications from us? You can
                withdraw your consent at any time. Please note that this will
                not affect transactional communications related to any active
                business relationship.
              </p>

              <OptOutForm
                withdrawEmail={withdrawEmail}
                setWithdrawEmail={(v) => {
                  setWithdrawEmail(v);
                  setWithdrawError(null);
                }}
                withdrawPhone={withdrawPhone}
                setWithdrawPhone={(v) => {
                  setWithdrawPhone(v);
                  setWithdrawError(null);
                }}
                withdrawTypes={withdrawTypes}
                handleWithdrawTypeChange={handleWithdrawTypeChange}
                isWithdrawing={isWithdrawing}
                handleWithdraw={handleWithdraw}
                handlePhoneChange={handlePhoneChange}
                withdrawSuccess={withdrawSuccess}
                withdrawError={withdrawError}
              />

              <div className="mt-8 border-t border-line pt-6">
                <h3 className="font-body text-lede font-semibold text-dsink">
                  Quick Opt-Out Options
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 font-body text-small leading-relaxed text-bodytext">
                  <li>
                    <strong className="text-dsink">Text Messages:</strong> Reply{" "}
                    <strong className="text-dsink">STOP</strong> to any SMS you
                    receive
                  </li>
                  <li>
                    <strong className="text-dsink">Emails:</strong> Click the{" "}
                    <strong className="text-dsink">Unsubscribe</strong> link in
                    any email
                  </li>
                  <li>
                    <strong className="text-dsink">Phone:</strong> Call us at{" "}
                    <a
                      href="tel:+15104054330"
                      className="text-action underline underline-offset-4 hover:opacity-80"
                    >
                      (510) 405-4330
                    </a>
                  </li>
                </ul>
                <p className="mt-4 font-body text-caption leading-relaxed text-dsmuted">
                  <strong className="text-dsink">Note:</strong> You will receive
                  a confirmation of your opt-out request. Allow up to 10
                  business days for processing.
                </p>
              </div>
            </div>

            {/* Your Rights Section */}
            <div className="rounded-token border border-line bg-band p-6 sm:p-8">
              <h2 className="font-body text-subhead font-semibold tracking-headline text-dsink">
                Your Privacy Rights
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-token border border-line bg-surface p-5">
                  <h3 className="font-body text-copy font-semibold text-dsink">
                    Access
                  </h3>
                  <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                    Request a copy of the personal data we hold about you
                  </p>
                </div>
                <div className="rounded-token border border-line bg-surface p-5">
                  <h3 className="font-body text-copy font-semibold text-dsink">
                    Correction
                  </h3>
                  <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                    Update or correct inaccurate information
                  </p>
                </div>
                <div className="rounded-token border border-line bg-surface p-5">
                  <h3 className="font-body text-copy font-semibold text-dsink">
                    Deletion
                  </h3>
                  <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                    Request deletion of your personal information
                  </p>
                </div>
                <div className="rounded-token border border-line bg-surface p-5">
                  <h3 className="font-body text-copy font-semibold text-dsink">
                    Portability
                  </h3>
                  <p className="mt-2 font-body text-small leading-relaxed text-bodytext">
                    Receive your data in a structured, portable format
                  </p>
                </div>
              </div>
              <p className="mt-6 font-body text-small leading-relaxed text-bodytext">
                To exercise these rights, contact us at{" "}
                <a
                  href="mailto:contact@forhemit.com"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  contact@forhemit.com
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+15104054330"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  (510) 405-4330
                </a>
              </p>
            </div>

            <nav
              aria-label="Related legal pages"
              className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 font-body text-small text-dsmuted"
            >
              <Link
                href="/privacy"
                className="text-action underline underline-offset-4 hover:opacity-80"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-action underline underline-offset-4 hover:opacity-80"
              >
                Terms of Use
              </Link>
              <Link
                href="/disclosures"
                className="text-action underline underline-offset-4 hover:opacity-80"
              >
                Disclosures
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}
