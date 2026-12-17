import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import TopicPhoto from "@/components/sections/TopicPhoto";
import { PAGE_IMAGES } from "@/lib/page-images";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  MessageSquare,
  Users,
  Home,
} from "lucide-react";
import type { Metadata } from "next";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import BrandPortrait from "@/components/brand/BrandPortrait";
import SectionExtras from "@/components/brand/SectionExtras";
import {
  businessInfo,
  gbpDescription,
  gbpDirectionsUrl,
  gbpFAQs,
  gbpMapEmbedUrl,
  gbpProfileUrl,
  generateLocalBusinessSchema,
  generateFAQSchema,
} from "@/lib/gbp-schema";
import { CALENDLY } from "@/lib/calendly";

export const metadata: Metadata = {
  title: "Affordable Homes Las Vegas | Google Business Profile",
  description:
    "Affordable Homes Las Vegas helps buyers find entry-level homes in southwest Las Vegas, including Mountain's Edge, Southern Highlands, and Rhodes Ranch. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes Las Vegas",
    "Mountain's Edge homes",
    "Southern Highlands homes",
    "Rhodes Ranch homes",
    "Dr. Jan Duffy realtor",
  ],
  openGraph: {
    title: "Affordable Homes Las Vegas",
    description: businessInfo.description,
    url: "https://www.searchforaffordablehomes.com/google-business",
    type: "profile",
  },
};

export default function GoogleBusinessPage() {
  const localBusinessSchema = generateLocalBusinessSchema();
  const faqSchema = generateFAQSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero - NAP Prominent */}
          <section className="max-w-5xl mx-auto mb-16">
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-200 mb-3">
                    {businessInfo.categories.primary}
                  </p>
                  <div className="mb-6 flex justify-center md:justify-start">
                    <BrandPortrait size="lg" priority />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    {businessInfo.name}
                  </h1>
                  <p className="text-xl text-blue-200 mb-2">
                    Opened {businessInfo.openingDateLabel}
                  </p>
                  <p className="text-slate-300 mb-6">
                    Dr. Jan Duffy, REALTOR® · License {businessInfo.license}
                  </p>

                  {/* NAP - Exact match to GBP */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">
                          {businessInfo.address.streetAddress}
                        </p>
                        <p>
                          {businessInfo.address.addressLocality},{" "}
                          {businessInfo.address.addressRegion}{" "}
                          {businessInfo.address.postalCode}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                      <a
                        href={`tel:${businessInfo.phone.tel}`}
                        className="font-medium hover:text-blue-300"
                      >
                        {businessInfo.phone.display}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-blue-400 flex-shrink-0" />
                      <a
                        href={businessInfo.phone.sms}
                        className="hover:text-blue-300"
                      >
                        Text {businessInfo.phone.display}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 rounded-xl p-8">
                  <h2 className="text-lg font-semibold mb-4">
                    Google Business Profile
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    <a
                      href={gbpProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-white text-slate-900 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Read reviews
                    </a>
                    <a
                      href="#office-listings"
                      className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Photos
                    </a>
                    <a
                      href={gbpProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Posts
                    </a>
                    <a
                      href="#gbp-qa"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Q&A
                    </a>
                    <a
                      href="#gbp-services"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Services
                    </a>
                    <a
                      href="#book"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Bookings
                    </a>
                    <a
                      href={gbpProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Ask for reviews
                    </a>
                    <a
                      href={gbpDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border border-white/30 px-4 py-3 rounded-lg font-semibold text-center"
                    >
                      Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <TopicPhoto src={PAGE_IMAGES.story.src} alt={PAGE_IMAGES.story.alt} />

          <OfficeListingsUnderHero />

          {/* Business Hours */}
          <section className="max-w-5xl mx-auto mb-16">
          <TopicPhoto compact src={PAGE_IMAGES.story.src} alt={PAGE_IMAGES.story.alt} />
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900">
                  Business Hours
                </h2>
              </div>
              <p className="text-slate-700 mb-4">
                Sunday–Saturday: {businessInfo.hoursLabel}. Appointment not
                required.
              </p>
              <h3 className="font-semibold text-slate-900 mb-2">
                Special hours — closed
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-700">
                {businessInfo.specialHours.map((closure) => (
                  <li key={closure.date}>
                    {closure.label} ({closure.date}): Closed
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="max-w-5xl mx-auto mb-16">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              Office map
            </h2>
            <iframe
              title="Map to Affordable Homes Las Vegas, 8850 W. Sunset, Suite 200"
              src={gbpMapEmbedUrl}
              className="h-80 w-full rounded-xl border border-slate-200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>

          {/* About - 750 Word Description Structure */}
          <section className="max-w-4xl mx-auto mb-16">
          <TopicPhoto compact src={PAGE_IMAGES.mission.src} alt={PAGE_IMAGES.mission.alt} />
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              About {businessInfo.name}
            </h2>

            {/* Section 1: Who We Are */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Experience & Background
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {gbpDescription.whoWeAre}
              </p>
            </div>

            {/* Section 2: What We Do */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Home className="h-5 w-5 text-blue-600" />
                Services & Value
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {gbpDescription.whatWeDo}
              </p>
            </div>

            {/* Section 3: Where We Serve */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                Areas Served
              </h3>
              <p className="text-slate-700 leading-relaxed">
                {gbpDescription.whereWeServe}
              </p>
            </div>
          </section>

          {/* Services - Each creates searchable GBP field */}
          <section id="gbp-services" className="max-w-5xl mx-auto mb-16 scroll-mt-24">
          <TopicPhoto compact src={PAGE_IMAGES.showingKeys.src} alt={PAGE_IMAGES.showingKeys.alt} />
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Services
            </h2>
            <p className="text-center text-slate-600 mb-8">
              Categories: {businessInfo.categories.primary} (primary).{" "}
              {businessInfo.categories.secondary.join(", ")}.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {businessInfo.services.map((service) => (
                <div
                  key={service.name}
                  className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {service.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Service Areas - Distance factor */}
          <section className="max-w-5xl mx-auto mb-16">
          <TopicPhoto compact src={PAGE_IMAGES.heroNeighborhood.src} alt={PAGE_IMAGES.heroNeighborhood.alt} />
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Service area
            </h2>
            <ul className="flex flex-wrap gap-2">
              {businessInfo.serviceAreas.map((area) => (
                <li
                  key={area}
                  className="bg-blue-50 text-slate-800 px-3 py-1 rounded-full text-sm"
                >
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-slate-900 mb-3">
                  From the business
                </h3>
                <ul className="space-y-2 text-slate-700">
                  {[
                    ...businessInfo.attributes.fromTheBusiness,
                    ...businessInfo.attributes.accessibility,
                    ...businessInfo.attributes.amenities,
                    ...businessInfo.attributes.crowd,
                    ...businessInfo.attributes.planning,
                    ...businessInfo.attributes.serviceOptions,
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Languages</h3>
                <ul className="flex flex-wrap gap-2">
                  {businessInfo.languages.map((language) => (
                    <li
                      key={language}
                      className="bg-slate-100 px-3 py-1 rounded-full text-sm text-slate-700"
                    >
                      {language}
                    </li>
                  ))}
                </ul>
                <h3 className="font-bold text-slate-900 mt-6 mb-3">Profiles</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href={gbpProfileUrl}
                      className="text-blue-700 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Business Profile
                    </a>
                  </li>
                  {businessInfo.socialProfiles.map((href) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="text-blue-700 hover:underline break-all"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {href}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ Section - Extra ranking boost */}
          <section id="gbp-qa" className="max-w-4xl mx-auto mb-16 scroll-mt-24">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Q&A
            </h2>
            <div className="space-y-4">
              {gbpFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <h3 className="font-bold text-slate-900 mb-3 flex items-start gap-2">
                    <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 ml-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Review CTA - Prominence factor */}
          <section className="max-w-4xl mx-auto mb-16">
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-8 text-center">
              <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Your Review Helps Others Find Quality Service
              </h2>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                If Dr. Jan helped you buy or sell a home, please consider
                sharing your experience. Mention your neighborhood, type of
                transaction, and what made the experience valuable.
              </p>
              <a
                href={gbpProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Read reviews and leave one
              </a>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="max-w-4xl mx-auto">
            <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-xl text-slate-300 mb-8">
                Contact Dr. Jan Duffy for a free consultation about buying or
                selling in Las Vegas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`tel:${businessInfo.phone.tel}`}
                  className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  {businessInfo.phone.display}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-white text-slate-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-slate-100 transition-colors"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  Send Message
                </Link>
              </div>
              <p className="text-slate-400 text-sm mt-6">
                {businessInfo.address.streetAddress},{" "}
                {businessInfo.address.addressLocality},{" "}
                {businessInfo.address.addressRegion}{" "}
                {businessInfo.address.postalCode}
              </p>
            </div>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">
          Profile synced December 17, 2026
        </div>
      </main>
      <div className="container mx-auto px-4">
        <SectionExtras
          headline="Talk affordable homes with Dr. Jan"
          url={CALENDLY.buyerConsultation}
        />
      </div>
      <div id="book" className="scroll-mt-24">
      <CalendlyBookingSection
        title="Book Your Affordable Homes Buyer Consultation"
        subtitle="30 minutes with Dr. Jan Duffy — payment-fit search plan, live MLS options, and clear next steps."
        url={CALENDLY.buyerConsultation}
      />
      </div>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
