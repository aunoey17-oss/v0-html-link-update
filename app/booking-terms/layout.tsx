import type { Metadata } from "next"
import { Playfair_Display, Jost } from "next/font/google"
import "./booking-terms.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
})

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600"],
})

export const metadata: Metadata = {
  title: "Booking Terms & Conditions · KinnSoul",
  description:
    "Everything you need to know before you confirm your place — written plainly, with care.",
}

export default function BookingTermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`${playfair.variable} ${jost.variable} booking-terms-page`}>
      {children}
    </div>
  )
}
