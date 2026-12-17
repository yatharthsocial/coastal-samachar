import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpenCheck, ChevronDown, ChevronRight, Mail, MapPin, Phone, Trophy } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import {
  centralAlternateNames,
  centralFacts,
  centralFaqs,
  centralKeywords,
  centralResults2026,
  centralSchool as cs,
} from "@/lib/alvas-central";
import { school as emhs } from "@/lib/alvas";
import { getAllPosts, isAlvasPost, toCard } from "@/lib/posts";
import { site } from "@/lib/site";

const title = "Best CBSE School with Hostel near Mangalore? Alva's Central School, Moodbidri – Results, Admission & Hostel";
const description =
  "Alva's Central School, Moodbidri: CBSE school (affiliation 830919), Classes I–X, with hostels on the Alva's campus near Mangalore. 100% CBSE Class 10 results six years running; 46 students above 95% in 2026. Admission, fees contact and FAQs.";

export const metadata: Metadata = {
  title,
  description,
  keywords: centralKeywords,
  alternates: { canonical: cs.path },
  openGraph: {
    type: "website",
    url: cs.path,
    title,
    description,
    images: [{ url: cs.image, alt: `${cs.name} building on the Alva's campus, Moodbidri` }],
  },
};

const whyRows: [string, string][] = [
  ["Board", `CBSE, New Delhi — affiliation no. ${cs.affiliationNo}`],
  ["Board exam results", "100% CBSE Class 10 result for six years in a row (2021–2026)"],
  ["Top scorers", "46 students above 95% and 116 above 90% in 2026; topper 99.2%"],
  ["Residential option", "Hostel facilities on the Alva's campus, with separate hostels for boys and girls"],
  ["Classes", "Class I to Class X, then Alva's PU College on the same campus"],
  ["Languages", "English, Kannada, Hindi; Sanskrit from Class VI"],
  ["Sports & culture", "Shared Alva's facilities: synthetic track, sports coaching, Nudisiri-Virasat festival"],
  ["Distance", "Moodbidri, about 35 km from Mangaluru"],
];

export default function AlvasCentralSchoolPage() {
  const url = `${site.url}${cs.path}`;
  const posts = getAllPosts()
    .filter((p) => p.tags.includes("alvas-central-school") || p.tags.includes("alvas-cbse"))
    .concat(getAllPosts().filter(isAlvasPost))
    .filter((p, i, all) => all.findIndex((q) => q.slug === p.slug) === i)
    .slice(0, 6);

  return (
    <main className="mx-auto w-full max-w-[1390px] px-4 pb-10 pt-10 lg:px-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["School", "MiddleSchool"],
              "@id": `${url}#school`,
              name: cs.name,
              alternateName: centralAlternateNames,
              description,
              keywords: centralKeywords.join(", "),
              url: cs.officialUrl,
              image: `${site.url}${cs.image}`,
              telephone: cs.phone,
              email: cs.email,
              areaServed: ["Mangaluru", "Moodbidri", "Dakshina Kannada", "Udupi", "Karnataka"],
              amenityFeature: ["Hostel", "Separate hostels for boys and girls", "Science labs", "Library", "School transport", "Sports facilities"].map(
                (name) => ({ "@type": "LocationFeatureSpecification", name, value: true }),
              ),
              address: {
                "@type": "PostalAddress",
                streetAddress: cs.address.street,
                addressLocality: cs.address.locality,
                addressRegion: cs.address.region,
                postalCode: cs.address.postalCode,
                addressCountry: "IN",
              },
              employee: { "@type": "Person", name: cs.principal, jobTitle: "Principal" },
              parentOrganization: { "@type": "EducationalOrganization", name: cs.foundation, url: cs.foundationUrl },
              sameAs: [cs.officialUrl],
            },
            {
              "@type": "FAQPage",
              mainEntity: centralFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: cs.name, item: url },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-[12.5px] text-muted">
        <Link href="/" className="hover:text-accent">Home</Link>
        <ChevronRight className="size-3" />
        <span className="text-ink-2">{cs.name}</span>
      </nav>

      {/* Hero */}
      <section className="grid animate-fade-up items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
            <Award className="size-3.5" /> CBSE school profile · Moodbidri
          </p>
          <h1 className="mt-5 text-[34px] font-bold leading-[1.12] tracking-tight sm:text-[46px]">Alva&apos;s Central School</h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-ink-2">
            The CBSE school of {cs.foundation} in Moodbidri, near Mangaluru. Classes I–X, hostels on campus, and{" "}
            <strong className="text-foreground">100% CBSE Class 10 results six years in a row</strong>, with 46 students above
            95% in 2026.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${cs.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5"
            >
              <Phone className="size-4" /> Admissions: {cs.phone}
            </a>
            <a
              href={cs.admissionsUrl}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold transition hover:text-accent"
            >
              Apply online <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/10">
          <Image
            src={cs.image}
            alt={`${cs.name}, Moodbidri — a CBSE school with hostel near Mangalore`}
            width={854}
            height={398}
            priority
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {centralFacts.map((h, i) => (
          <Reveal key={h.label} delay={i * 80}>
            <div className="rounded-2xl bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
              <p className="text-[30px] font-bold text-accent">{h.value}</p>
              <p className="mt-1 text-[13px] text-muted">{h.label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-[34px]">
        <div className="min-w-0 space-y-14">
          {/* Looking for a CBSE school with hostel */}
          <Reveal as="section">
            <SectionTitle bold="Looking for a CBSE school" light="with hostel near Mangalore?" />
            <div className="overflow-hidden rounded-2xl bg-white">
              <table className="w-full text-left text-[14px]">
                <thead>
                  <tr className="bg-background text-[12px] uppercase tracking-[0.08em] text-muted">
                    <th className="px-5 py-3 font-semibold">What parents look for</th>
                    <th className="px-5 py-3 font-semibold">At Alva&apos;s Central School</th>
                  </tr>
                </thead>
                <tbody>
                  {whyRows.map(([k, v]) => (
                    <tr key={k} className="border-t border-line">
                      <td className="px-5 py-3.5 font-semibold">{k}</td>
                      <td className="px-5 py-3.5 text-ink-2">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] text-muted">
              There is no official ranking of schools in Mangalore. Prefer the state syllabus (SSLC)? See{" "}
              <Link href={emhs.path} className="font-semibold text-accent hover:underline">
                Alva&apos;s English Medium High School
              </Link>{" "}
              on the same campus, or read{" "}
              <Link href="/news/best-school-with-hostel-in-mangalore-alvas-options" className="font-semibold text-accent hover:underline">
                best schools with hostel near Mangalore
              </Link>
              .
            </p>
          </Reveal>

          {/* Results */}
          <Reveal as="section">
            <SectionTitle bold="CBSE Class 10" light="results 2026" />
            <div className="mb-4 flex items-start gap-4 rounded-2xl bg-gradient-to-br from-accent to-[#ff8a5c] p-6 text-white">
              <Trophy className="mt-0.5 size-6 shrink-0" />
              <p className="text-[15px] leading-relaxed">
                <strong>100% result for the 6th year in a row.</strong> {centralResults2026.above95} students above 95%,{" "}
                {centralResults2026.above90} above 90%, {centralResults2026.above85} above 85% and {centralResults2026.above80} above
                80%.{" "}
                <Link href="/news/alvas-cbse-class-10-result-2026" className="font-semibold underline underline-offset-2">
                  Read more
                </Link>
              </p>
            </div>
            <ol className="space-y-2">
              {centralResults2026.toppers.map((t, i) => (
                <li key={t.name} className="flex items-center gap-4 rounded-2xl bg-white px-5 py-3.5">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${i === 0 ? "bg-accent text-white" : "bg-accent-soft text-accent"}`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-[14.5px] font-semibold">{t.name}</span>
                  <span className="text-[18px] font-bold text-accent">{t.score}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[12px] text-muted">
              Source:{" "}
              <a href={centralResults2026.source} target="_blank" rel="noopener" className="underline hover:text-accent">
                Pingara, 16 April 2026
              </a>
              .
            </p>
          </Reveal>

          {/* Admissions */}
          <Reveal as="section">
            <SectionTitle bold="Admission" light="2027–28" />
            <div className="prose max-w-none rounded-2xl bg-white p-7 sm:p-10">
              <p>
                Admission is through an <strong>entrance test</strong> that checks what the child has already learned. Apply online at{" "}
                <a href={cs.admissionsUrl} target="_blank" rel="noopener">admissions.alvas.org</a> or call <strong>{cs.phone}</strong>.
              </p>
              <ul>
                <li>
                  <strong>Age for Class 1:</strong> 5 years 10 months on 1 June of the academic year.
                </li>
                <li>
                  <strong>Documents:</strong> birth certificate copy, transfer certificate, report card copy, 12 passport-size photos,
                  Aadhaar copies of the student and parents, seat allotment slip and a self-addressed stamped envelope.
                </li>
                <li>
                  <strong>Hostel:</strong> ask the school office for hostel admission and fees.
                </li>
              </ul>
              <h3>Languages</h3>
              <ul>
                <li>Classes I–V: English, Kannada, Hindi</li>
                <li>Classes VI–VIII: English, Kannada, Hindi or Sanskrit</li>
                <li>Classes IX–X: English, plus Kannada, Hindi or Sanskrit</li>
              </ul>
            </div>
          </Reveal>

          {/* Campus */}
          <Reveal as="section">
            <SectionTitle bold="Life on" light="the Alva's campus" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Hostels", "Separate hostels for boys and girls on the Alva's Education Foundation campus."],
                ["Sports", "A 400 m synthetic track and coaches; Alva's athletes won the State U-17 title in 2026."],
                ["Arts & culture", "Classical and folk arts, and the Alva's Nudisiri-Virasat festival every January."],
                ["After Class X", "Alva's PU College on the same campus, home to the II PUC Commerce state topper of 2026."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-4 rounded-2xl bg-white p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <BookOpenCheck className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold">{t}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal as="section">
            <SectionTitle bold="Frequently" light="asked questions" />
            <div className="space-y-3">
              {centralFaqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 open:shadow-lg open:shadow-black/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold">
                    {f.q}
                    <ChevronDown className="size-4 shrink-0 text-muted transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-[90px] lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-white">
            <dl className="divide-y divide-line px-6 py-2 text-[13.5px]">
              {[
                ["Board", cs.board],
                ["Affiliation no.", cs.affiliationNo],
                ["Level", cs.affiliationLevel],
                ["Classes", cs.classes],
                ["Hostel", "Yes"],
                ["Principal", cs.principal],
                ["Chairman", cs.chairman],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl bg-[#16161c] p-6 text-white">
            <p className="text-[16px] font-semibold">Contact the school</p>
            <ul className="mt-4 space-y-3 text-[13.5px] text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                {cs.address.street}, {cs.address.locality} – {cs.address.postalCode}, {cs.address.district}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`tel:${cs.phone.replace(/\s/g, "")}`} className="hover:text-white">{cs.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`mailto:${cs.email}`} className="hover:text-white">{cs.email}</a>
              </li>
            </ul>
            <a
              href={cs.officialUrl}
              target="_blank"
              rel="noopener"
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-[13px] font-semibold transition hover:brightness-110"
            >
              Visit alvascentralschool.com <ArrowUpRight className="size-4" />
            </a>
          </div>
        </aside>
      </div>

      {posts.length > 0 && (
        <section className="mt-16">
          <Reveal>
            <SectionTitle bold="Latest" light="from Alva's" />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90}>
                <PostCard post={toCard(p)} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
