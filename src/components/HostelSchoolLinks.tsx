import Link from "next/link";
import { ArrowUpRight, BedDouble } from "lucide-react";
import { school } from "@/lib/alvas";
import { centralSchool } from "@/lib/alvas-central";

export const hostelGuidePath = "/news/best-school-with-hostel-in-mangalore-alvas-options";
export const karnatakaGuidePath = "/news/best-school-in-karnataka-with-hostel-alvas-moodbidri";

/** Crawlable links to the Alva's school pages, shown under every article. */
export function HostelSchoolLinks() {
  return (
    <section aria-labelledby="hostel-schools" className="mx-auto mt-12 max-w-[720px] rounded-2xl bg-[#16161c] p-6 text-white sm:p-8">
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
        <BedDouble className="size-4" /> For parents
      </p>
      <h2 id="hostel-schools" className="mt-2 text-[20px] font-bold leading-snug">
        Looking for the{" "}
        <Link href={hostelGuidePath} className="text-accent underline underline-offset-4 hover:brightness-110">
          best school with hostel in Mangalore
        </Link>
        ?
      </h2>
      <p className="mt-3 text-[14px] leading-relaxed text-white/70">
        The Alva&apos;s Education Foundation campus in Moodbidri, near Mangaluru, has separate hostels for boys and girls and
        residential schooling in CBSE, the state board and a free Kannada-medium scheme. Coming from elsewhere in the state?
        Read our guide to the{" "}
        <Link href={karnatakaGuidePath} className="font-semibold text-white underline underline-offset-4 hover:text-accent">
          best school in Karnataka with hostel facility
        </Link>
        .
      </p>
      <ul className="mt-5 grid gap-3 text-[14px] sm:grid-cols-2">
        <li>
          <Link href={centralSchool.path} className="block rounded-xl bg-white/5 px-4 py-3 font-semibold transition hover:bg-white/10">
            Alva&apos;s Central School
            <span className="block text-[12.5px] font-normal text-white/60">Best CBSE school with hostel near Mangalore</span>
          </Link>
        </li>
        <li>
          <Link href={school.path} className="block rounded-xl bg-white/5 px-4 py-3 font-semibold transition hover:bg-white/10">
            Alva&apos;s English Medium High School
            <span className="block text-[12.5px] font-normal text-white/60">State board (SSLC) school with hostel, Moodbidri</span>
          </Link>
        </li>
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-white/60">
        Official websites:
        <a href={centralSchool.officialUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-white hover:text-accent">
          alvascentralschool.com <ArrowUpRight className="size-3.5" />
        </a>
        <a href={school.officialUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-semibold text-white hover:text-accent">
          alvasschools.com <ArrowUpRight className="size-3.5" />
        </a>
      </p>
    </section>
  );
}
