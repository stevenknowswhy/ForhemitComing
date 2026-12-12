"use client";

import Link from "next/link";

export function PrivacyPageClient() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-module="legal-privacy"
      className="bg-ground font-body text-dsink"
    >
      <section className="border-b border-line bg-ground py-14 sm:py-20">
        <div className="mx-auto w-full max-w-prose px-5 sm:px-8">
          <p className="text-eyebrow font-bold uppercase tracking-eyebrow text-action">
            Legal
          </p>
          <h1 className="mt-4 font-body text-section font-semibold leading-tight tracking-headline text-dsink">
            Privacy Policy
          </h1>
          <p className="mt-3 font-body text-caption text-dsmuted">
            Last updated: November 17, 2026
          </p>
        </div>
      </section>

      <section className="bg-ground py-12 sm:py-16">
        <div className="mx-auto w-full max-w-prose px-5 sm:px-8">
          <div className="space-y-10">
            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                What we collect
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Forhemit is an employee-ownership succession advisory firm. This
                website collects only what you choose to send us. The assessment
                first asks whether you are a founder or a professional, the kind
                of work you do, and your industry — then five yes-or-no questions
                about your business — whether it has $3M or more in revenue, 20 or
                more verifiable U.S. employees, has been profitable for 3 years or
                more, can allow 120 days for a transition, and whether you can
                be available to the company for a transition period of 4 to 12
                months after closing — on call for check-ins, introductions, and
                questions, not working hands-on. We record those answers
                anonymously, together with the result the assessment gives you.
                The record holds no name, email address, or anything else that
                identifies you or your company, and we use it only to understand
                who the assessment serves. If you choose to continue after your
                result, we ask for your name, email address, and company name,
                and save those details so we can respond to you personally. The
                contact form collects your name, email address, and your message.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                How we use it
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Submissions are used solely to evaluate and respond to your
                inquiry about an employee-ownership transition or a partnership
                introduction. We do not sell, rent, or share your information
                with third parties for marketing, and we do not add you to a
                mailing list.
              </p>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Submissions are stored for us by the providers that host this
                website and deliver its forms. They process your information
                only to run the site, never for their own purposes.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Confidentiality
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                Succession planning is sensitive. Information you share about
                your company&apos;s financials, headcount, and intentions is
                treated as confidential and is reviewed only by Forhemit
                personnel involved in responding to you.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Retention and your choices
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                We keep submissions only as long as needed to respond and, where
                a professional relationship follows, to serve it. You may ask us
                at any time to see, correct, or delete the information you
                submitted. Write to{" "}
                <a
                  href="mailto:contact@forhemit.com"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  contact@forhemit.com
                </a>
                , or use the contact form, and we will comply promptly.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Tracking and analytics
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                We use Vercel Analytics and PostHog to understand how this site
                is used: which pages are read, and whether the steps toward an
                application are completed. Vercel Analytics is cookieless.
                PostHog records page views and the specific actions named on
                this site, such as starting or completing the 2-Minute Check,
                and it can record a masked replay of a visit so we can see
                where a page confused someone. Form inputs are always masked
                in those recordings, recording is off on account, portal, and
                payment pages, and we never send PostHog your name, email,
                company name, or anything you type into a form. Neither tool
                identifies you to us, and neither follows you across other
                websites. We set no advertising
                trackers, and no other party collects information about your
                activity across other websites through this site. If you buy the
                Self Guided Transition Service, payment is handled by Stripe on
                its own pages — your card details go to Stripe and never touch
                our systems. Because the site does not track you across other
                websites, it does not respond to browser &quot;Do Not Track&quot;
                signals.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Changes to this policy
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                If we change this policy in a way that matters, we will post the
                new version on this page and update the date at the top. The
                version posted here is the one that applies.
              </p>
            </section>

            <section>
              <h2 className="font-body text-subhead font-semibold leading-snug tracking-headline text-dsink">
                Who we are and how to reach us
              </h2>
              <p className="mt-4 font-body text-copy leading-relaxed text-bodytext">
                This site is published by Forhemit, a California Public Benefit
                Corporation, 55 9th Street, San Francisco, CA. Questions about
                this policy:{" "}
                <a
                  href="mailto:contact@forhemit.com"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  contact@forhemit.com
                </a>{" "}
                or{" "}
                <a
                  href="tel:+15104054330"
                  className="text-action underline underline-offset-4 hover:opacity-80"
                >
                  (510) 405-4330
                </a>
                .
              </p>
            </section>
          </div>

          <nav
            aria-label="Related legal pages"
            className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 font-body text-small text-dsmuted"
          >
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
            <Link
              href="/opt-in"
              className="text-action underline underline-offset-4 hover:opacity-80"
            >
              Communication Preferences
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
