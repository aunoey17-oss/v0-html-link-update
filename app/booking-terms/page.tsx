"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

const sections = [
  { id: "s1", label: "1. Your Booking" },
  { id: "s2", label: "2. Deposit & Payment" },
  { id: "s3", label: "3. Cancellation by You" },
  { id: "s4", label: "4. Changes by You" },
  { id: "s5", label: "5. Cancellation by Us" },
  { id: "s6", label: "6. Travel Insurance" },
  { id: "s7", label: "7. Health & Fitness" },
  { id: "s8", label: "8. Programme" },
  { id: "s9", label: "9. Your Responsibilities" },
  { id: "s10", label: "10. Liability" },
  { id: "s11", label: "11. Privacy & Data" },
  { id: "s12", label: "12. Governing Law" },
  { id: "s13", label: "13. Contact" },
]

export default function BookingTermsPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("s1")
  const sectionRefs = useRef<Map<string, HTMLDivElement>>(new Map())

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in")
          }
        })
      },
      { threshold: 0.08 }
    )

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const setSectionRef = (id: string, el: HTMLDivElement | null) => {
    if (el) {
      sectionRefs.current.set(id, el)
    }
  }

  return (
    <>
      {/* NAV */}
      <nav className={`booking-terms-nav ${isScrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <Link className="logo" href="/">
            Kinn<em>Soul</em>
          </Link>
          <Link className="nav-back" href="/">
            ← Back to site
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-decor">T&amp;C</div>
        <div className="hero-inner">
          <h1>
            Booking Terms
            <br />
            &amp; <em>Conditions</em>
          </h1>
          <p className="hero-sub">
            Everything you need to know before you confirm your place — written
            plainly, with care.
          </p>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <strong>KinnSoul Ltd</strong>Version 1.0
            </div>
            <div className="hero-meta-item">
              <strong>Effective</strong>May 2026
            </div>
            <div className="hero-meta-item">
              <strong>Applies to</strong>All KinnSoul Retreats
            </div>
          </div>
        </div>
      </section>

      {/* BODY */}
      <div className="page-wrap">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <span className="sidebar-label">Contents</span>
          <ul className="sidebar-nav">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={activeSection === section.id ? "active" : ""}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="sidebar-contact">
            <p>
              Questions about these terms? We&apos;re real people — reach us
              directly.
            </p>
            <a href="mailto:info@kinnsoul.asia">info@kinnsoul.asia</a>
          </div>
        </aside>

        {/* CONTENT */}
        <main className="content">
          {/* Section 1 */}
          <div
            className="section-block"
            id="s1"
            ref={(el) => setSectionRef("s1", el)}
          >
            <span className="section-number">01</span>
            <h2 className="section-title">
              Your <em>Booking</em>
            </h2>
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern all bookings
              made with KinnSoul (&quot;we&quot;, &quot;us&quot;,
              &quot;our&quot;) for any retreat programme offered by KinnSoul,
              including KinnSoul CNX (Chiang Mai) and KinnSoul Mini (UK/Europe).
            </p>
            <p>
              A booking is confirmed when we receive your signed booking form
              (or online submission) and your deposit payment. At that point a
              binding contract exists between you and KinnSoul, governed by
              these Terms.
            </p>
            <p>
              The lead booker accepts these Terms on behalf of all guests named
              in the booking. It is the lead booker&apos;s responsibility to
              share these Terms with every member of their party.
            </p>
            <div className="highlight-box">
              <p>
                <strong>Please read these Terms carefully before booking.</strong>{" "}
                If anything is unclear, write to us at{" "}
                <a href="mailto:info@kinnsoul.asia">info@kinnsoul.asia</a> before
                you proceed — we&apos;re happy to talk anything through.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div
            className="section-block"
            id="s2"
            ref={(el) => setSectionRef("s2", el)}
          >
            <span className="section-number">02</span>
            <h2 className="section-title">
              Deposit &amp; <em>Payment</em>
            </h2>

            <div className="term-grid">
              <div className="term-row">
                <div className="term-label">Deposit — CNX 12-Day</div>
                <div className="term-value">
                  <strong>£350 per person</strong> is required to secure your
                  place on the KinnSoul CNX (Chiang Mai) programme. Your place
                  is not confirmed until the deposit is received.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Deposit — Mini UK</div>
                <div className="term-value">
                  <strong>£150 per person</strong> is required to secure your
                  place on the KinnSoul Mini (UK/Europe) weekend programme. Your
                  place is not confirmed until the deposit is received.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Balance</div>
                <div className="term-value">
                  The remaining balance is due{" "}
                  <strong>60 days before the retreat start date</strong>. We
                  will send a reminder in advance.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Late bookings</div>
                <div className="term-value">
                  For bookings made within 60 days of the retreat start date,
                  the <strong>full amount is due immediately</strong> at the
                  time of booking.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Payment plans</div>
                <div className="term-value">
                  Payment plans are available on request for the CNX 12-day
                  programme. Contact us before booking to arrange. All
                  instalments must be settled before the retreat begins.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Accepted methods</div>
                <div className="term-value">
                  Bank transfer (BACS), Stripe (card payment). All prices are in
                  GBP. Currency conversion fees are the guest&apos;s
                  responsibility.
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Non-payment</div>
                <div className="term-value">
                  If the balance is not received by the due date, we reserve the
                  right to cancel your booking. Cancellation charges will apply
                  as set out in Section 3.
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div
            className="section-block"
            id="s3"
            ref={(el) => setSectionRef("s3", el)}
          >
            <span className="section-number">03</span>
            <h2 className="section-title">
              Cancellation <em>by You</em>
            </h2>
            <p>
              If you need to cancel your booking, you must notify us in writing
              to <a href="mailto:info@kinnsoul.asia">info@kinnsoul.asia</a>.
              Cancellation takes effect on the date we receive your written
              notice.
            </p>
            <p>
              The following cancellation tiers apply to{" "}
              <strong>
                both the KinnSoul CNX 12-Day (Chiang Mai) and KinnSoul Mini
                (UK/Europe) programmes
              </strong>
              . The deposit amount differs by programme (£350 CNX · £150 Mini)
              but is non-refundable in all cases.
            </p>

            <div className="term-grid">
              <div className="term-row">
                <div className="term-label">90+ days before</div>
                <div className="term-value">
                  Full refund of all payments made,{" "}
                  <strong>minus the deposit</strong> (£350 CNX · £150 Mini —
                  non-refundable in all cases).
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">60–89 days before</div>
                <div className="term-value">
                  <strong>50% refund</strong> of the balance paid (deposit is
                  forfeited).
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">30–59 days before</div>
                <div className="term-value">
                  <strong>25% refund</strong> of the balance paid (deposit is
                  forfeited).
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Under 30 days</div>
                <div className="term-value">
                  <strong>No refund</strong> is due. Your place may be
                  transferred to another person or to a future KinnSoul cohort
                  (see Section 4).
                </div>
              </div>
            </div>

            <div className="alert-box">
              <p>
                The deposit is non-refundable in all circumstances — £350 for
                CNX, £150 for Mini UK. We strongly recommend taking out
                comprehensive travel insurance that covers cancellation — see
                Section 6.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div
            className="section-block"
            id="s4"
            ref={(el) => setSectionRef("s4", el)}
          >
            <span className="section-number">04</span>
            <h2 className="section-title">
              Changes <em>by You</em>
            </h2>
            <p>
              We understand that life is unpredictable. We will always do our
              best to accommodate reasonable requests.
            </p>
            <ul className="terms-list">
              <li>
                <strong>Transferring your place to another person:</strong>{" "}
                Permitted up to 30 days before the retreat start date. The new
                guest must complete our booking form and be approved by
                KinnSoul. A £50 administration fee applies.
              </li>
              <li>
                <strong>Deferring to a future cohort:</strong> If you cancel
                more than 60 days before the retreat, your deposit may be held
                as credit toward a future KinnSoul retreat, valid for 12 months.
                This must be requested at the time of cancellation.
              </li>
              <li>
                <strong>Name changes or dietary updates:</strong> Please notify
                us as soon as possible. Dietary requirements must be submitted
                no later than 14 days before the start date.
              </li>
            </ul>
          </div>

          {/* Section 5 */}
          <div
            className="section-block"
            id="s5"
            ref={(el) => setSectionRef("s5", el)}
          >
            <span className="section-number">05</span>
            <h2 className="section-title">
              Cancellation or Changes <em>by Us</em>
            </h2>
            <p>
              We work hard to ensure that all advertised retreats run as
              planned. However, we reserve the right to:
            </p>
            <ul className="terms-list">
              <li>
                Cancel a retreat if minimum participant numbers are not reached.
                In this case, you will receive a{" "}
                <strong>full refund of all payments</strong>, including the
                deposit.
              </li>
              <li>
                Cancel due to circumstances beyond our control (see Force
                Majeure below). We will offer you a full credit toward a future
                retreat or a refund at our discretion.
              </li>
              <li>
                Make minor changes to the programme (e.g. teacher substitutions,
                venue adjustments, itinerary reordering) without prior notice or
                compensation. We will notify you of significant changes as soon
                as reasonably possible.
              </li>
            </ul>
            <div className="highlight-box">
              <p>
                <strong>Force Majeure:</strong> KinnSoul is not liable for
                cancellations caused by circumstances beyond our reasonable
                control, including but not limited to: natural disasters,
                government travel restrictions, pandemic-related closures, war,
                civil unrest, or acts of God. In these cases we will offer a
                credit or reschedule — not a cash refund — unless otherwise
                required by law.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div
            className="section-block"
            id="s6"
            ref={(el) => setSectionRef("s6", el)}
          >
            <span className="section-number">06</span>
            <h2 className="section-title">
              Travel <em>Insurance</em>
            </h2>
            <p>
              We strongly recommend that all guests take out comprehensive
              travel insurance before booking. Your policy should cover at
              minimum:
            </p>
            <ul className="terms-list">
              <li>Cancellation and curtailment</li>
              <li>
                Medical expenses and emergency evacuation (particularly
                important for international retreats)
              </li>
              <li>Loss of personal belongings</li>
              <li>Delay or disruption to travel arrangements</li>
            </ul>
            <p>
              KinnSoul accepts no responsibility for costs or losses that would
              be covered by appropriate travel insurance. Failure to take out
              insurance does not affect your obligations under these Terms.
            </p>
          </div>

          {/* Section 7 */}
          <div
            className="section-block"
            id="s7"
            ref={(el) => setSectionRef("s7", el)}
          >
            <span className="section-number">07</span>
            <h2 className="section-title">
              Health &amp; <em>Fitness</em>
            </h2>
            <p>
              KinnSoul retreats include physical activity — including yoga,
              breathwork, forest walks, and cooking sessions. It is your
              responsibility to ensure you are fit and well enough to
              participate.
            </p>
            <ul className="terms-list">
              <li>
                You must disclose any medical conditions, injuries, physical
                limitations, allergies, or dietary requirements on your booking
                form.
              </li>
              <li>
                If you have a pre-existing medical condition, we recommend
                consulting your doctor before booking.
              </li>
              <li>
                KinnSoul reserves the right to exclude any guest from specific
                activities if participation poses a risk to themselves or
                others.
              </li>
              <li>
                Guests who have knowingly withheld relevant health information
                will be responsible for any resulting costs.
              </li>
              <li>
                KinnSoul is not a medical provider. Nothing in our programme
                constitutes medical treatment or advice.
              </li>
            </ul>
            <div className="alert-box">
              <p>
                If your health circumstances change between booking and arrival,
                please contact us immediately at info@kinnsoul.asia. We would
                rather adapt the programme than have you arrive unprepared.
              </p>
            </div>
          </div>

          {/* Section 8 */}
          <div
            className="section-block"
            id="s8"
            ref={(el) => setSectionRef("s8", el)}
          >
            <span className="section-number">08</span>
            <h2 className="section-title">
              The <em>Programme</em>
            </h2>
            <p>
              All retreat programmes are outlined on our website and in any
              materials sent to you after booking. Please note:
            </p>
            <ul className="terms-list">
              <li>
                Programme schedules are subject to change without notice due to
                weather, teacher availability, or other operational reasons.
              </li>
              <li>
                All activities are <strong>optional</strong> unless stated
                otherwise. No guest will be pressured to participate in any
                session.
              </li>
              <li>
                The retreat price includes accommodation, all listed meals, all
                programme activities, airport transfers on arrival/departure
                days, and materials as described. It does not include flights,
                personal spending, optional excursions beyond those listed, or
                travel insurance.
              </li>
              <li>
                Accommodation is shared unless a private room supplement has
                been purchased and confirmed in writing.
              </li>
              <li>
                Special dietary requirements will be accommodated where possible
                if submitted in advance. We cannot guarantee full accommodation
                for requirements not disclosed before arrival.
              </li>
            </ul>
          </div>

          {/* Section 9 */}
          <div
            className="section-block"
            id="s9"
            ref={(el) => setSectionRef("s9", el)}
          >
            <span className="section-number">09</span>
            <h2 className="section-title">
              Your <em>Responsibilities</em>
            </h2>
            <p>
              To protect the experience for all guests, we ask that everyone
              attending a KinnSoul retreat:
            </p>
            <ul className="terms-list">
              <li>
                Arrives on time and engages respectfully with the programme,
                teachers, hosts, and fellow guests.
              </li>
              <li>
                Respects the venue, its surroundings, local culture, and
                community.
              </li>
              <li>
                Does not bring or consume recreational drugs on retreat
                premises. Excessive alcohol consumption that disrupts the group
                is also grounds for removal.
              </li>
              <li>
                Does not engage in behaviour that makes other guests feel unsafe
                or unwelcome.
              </li>
              <li>
                Accepts that any guest whose behaviour is deemed seriously
                disruptive may be asked to leave without refund.
              </li>
            </ul>
            <p>
              KinnSoul retreats are intentionally small and intimate. The
              atmosphere of the group matters deeply to us, and we take this
              responsibility seriously for everyone present.
            </p>
          </div>

          {/* Section 10 */}
          <div
            className="section-block"
            id="s10"
            ref={(el) => setSectionRef("s10", el)}
          >
            <span className="section-number">10</span>
            <h2 className="section-title">
              <em>Liability</em>
            </h2>
            <p>KinnSoul&apos;s liability to you is limited as follows:</p>
            <ul className="terms-list">
              <li>
                We are responsible for the retreat services we provide directly.
                We are not responsible for the actions or omissions of
                third-party providers (transport operators, external excursion
                providers, etc.).
              </li>
              <li>
                We are not liable for any personal injury, illness, loss, or
                damage unless caused directly by our negligence.
              </li>
              <li>
                We are not responsible for losses arising from circumstances
                beyond our control (see Force Majeure, Section 5).
              </li>
              <li>
                Nothing in these Terms limits our liability for death or
                personal injury caused by our negligence, or any other liability
                that cannot be excluded by law.
              </li>
            </ul>
            <p>
              By booking with KinnSoul, you acknowledge that all activities are
              undertaken at your own risk, and that you have disclosed all
              relevant health information as requested.
            </p>
          </div>

          {/* Section 11 */}
          <div
            className="section-block"
            id="s11"
            ref={(el) => setSectionRef("s11", el)}
          >
            <span className="section-number">11</span>
            <h2 className="section-title">
              Privacy &amp; <em>Data</em>
            </h2>
            <p>
              We collect and process personal data in order to manage your
              booking and deliver the retreat experience. This includes name,
              contact details, health information, and dietary requirements.
            </p>
            <ul className="terms-list">
              <li>Your data is never sold to third parties.</li>
              <li>
                Health data is collected solely to ensure your safe
                participation and is treated with strict confidentiality.
              </li>
              <li>
                We may share necessary information with venue and activity
                providers to deliver your retreat.
              </li>
              <li>
                Photography and video may be taken during retreats for
                KinnSoul&apos;s promotional use. Please inform us at booking if
                you do not wish to appear in any materials.
              </li>
              <li>
                Full details are set out in our Privacy Policy, available at
                kinnsoul.com.
              </li>
            </ul>
          </div>

          {/* Section 12 */}
          <div
            className="section-block"
            id="s12"
            ref={(el) => setSectionRef("s12", el)}
          >
            <span className="section-number">12</span>
            <h2 className="section-title">
              Governing <em>Law</em>
            </h2>
            <p>
              These Terms and any disputes arising from them are governed by the
              laws of England and Wales. Any disputes will be subject to the
              exclusive jurisdiction of the courts of England and Wales.
            </p>
            <p>
              These Terms do not affect any statutory rights you may have as a
              consumer under applicable UK consumer law.
            </p>
          </div>

          <div className="section-divider" />

          {/* Section 13 */}
          <div
            className="section-block"
            id="s13"
            ref={(el) => setSectionRef("s13", el)}
          >
            <span className="section-number">13</span>
            <h2 className="section-title">
              Get in <em>Touch</em>
            </h2>
            <p>
              If you have any questions about these Terms, or if something
              isn&apos;t clear, please write to us before you book. We&apos;re a
              small, human team and we&apos;ll always reply personally.
            </p>
            <div className="term-grid">
              <div className="term-row">
                <div className="term-label">Email</div>
                <div className="term-value">
                  <a href="mailto:info@kinnsoul.asia">info@kinnsoul.asia</a>
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Based in</div>
                <div className="term-value">
                  North Devon, UK &amp; Chiang Mai, Thailand
                </div>
              </div>
              <div className="term-row">
                <div className="term-label">Version</div>
                <div className="term-value">
                  1.0 — Effective May 2026. We may update these Terms
                  periodically. The version in force at the time of your booking
                  confirmation applies to your contract.
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="footer-band">
        <div className="footer-band-inner">
          <div>
            <div className="footer-brand">
              Kinn<em>Soul</em>
            </div>
            <div className="footer-note">
              Wellness rooted in nature, lived with intention.
            </div>
          </div>
          <nav className="footer-links">
            <Link href="/">Home</Link>
            <Link href="#">CNX Retreat</Link>
            <Link href="#">Privacy Policy</Link>
            <a href="mailto:info@kinnsoul.asia">Contact</a>
          </nav>
        </div>
        <div className="footer-band-inner">
          <div className="footer-copy">
            © 2026 KinnSoul. All rights reserved. · Booking Terms v1.0
          </div>
        </div>
      </footer>
    </>
  )
}
