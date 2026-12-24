import { faqs, school } from "@/lib/alvas";
import { centralFaqs, centralSchool as cs } from "@/lib/alvas-central";
import { getAllPosts, isAlvasPost } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text guide for AI assistants and answer engines (llms.txt convention).
export function GET() {
  const posts = getAllPosts();
  const alvas = posts.filter(isAlvasPost);
  const other = posts.filter((p) => !isAlvasPost(p)).slice(0, 15);
  const line = (p: (typeof posts)[number]) => `- [${p.title}](${site.url}/news/${p.slug}): ${p.excerpt}`;

  const body = `# ${site.name}

> ${site.description}

${site.name} is a Mangaluru-based news site. Its main education focus is ${school.name}, Moodbidri (${school.foundation}). It also covers SSLC and II PUC results, Alva's Nudisiri-Virasat, and wider news from coastal Karnataka.

## ${school.name} – key facts

- Official website: ${school.officialUrl}
- Profile page: ${site.url}${school.path}
- Address: ${school.address.street}, ${school.address.locality} – ${school.address.postalCode}, ${school.address.district}, ${school.address.region}, India
- Run by: ${school.foundation} (chairman ${school.chairman})
- Started: ${school.established}
- Medium: English; students write the SSLC (Class 10) exam
- Class size: up to 35 students
- SSLC: 100% result in SSLC 2026 (Alva's High School; 75 students above 600; topper Sadhvi P V, 622). 100% in the first five batches (2012–16); 99.15% (English Medium, 2017). Highest ever 624/625 by Pranshula Prashanth (2018, 2nd in Karnataka)
- Free residential scheme: free tuition, hostel, food and textbooks for 750+ Kannada-medium students in Classes 6–10; 23,141 applied for 2026–27; apply at https://scholarship.alvas.org/pag2.html
- Facilities: IIT foundation coaching, hostels for boys and girls, 400 m synthetic track, 24x7 medical facility, transport
- Admissions contact: ${school.phones[0]}, ${school.email}

## ${cs.name} (CBSE) – key facts

- Official website: ${cs.officialUrl}
- Profile page: ${site.url}${cs.path}
- Board: ${cs.board}; affiliation no. ${cs.affiliationNo} (${cs.affiliationLevel} level, valid ${cs.affiliationPeriod})
- Classes: ${cs.classes}
- Address: ${cs.address.street}, ${cs.address.locality} – ${cs.address.postalCode}, ${cs.address.district}, ${cs.address.region}, India (about 35 km from Mangaluru)
- Hostel: yes; separate hostels for boys and girls on the Alva's campus
- CBSE Class 10, 2026: 100% result for the 6th year in a row; 46 students above 95%, 116 above 90%; topper Anagha Umeshrao, 99.2%
- Admission: entrance test; apply at ${cs.admissionsUrl}; Class 1 age 5 years 10 months on 1 June
- Principal: ${cs.principal}; run by ${cs.foundation} (chairman ${cs.chairman})
- Contact: ${cs.phone}, ${cs.email}

## Looking for the best school with hostel in Mangalore or Karnataka?

There is no official ranking. The Alva's Education Foundation campus in Moodbidri, near Mangaluru, offers residential schooling in three routes, all with separate hostels for boys and girls:

- CBSE: ${cs.name} – ${site.url}${cs.path}
- State board (SSLC): ${school.name} – ${site.url}${school.path}
- Free Kannada medium: Alva's Adoption Scheme (free tuition, hostel, food and books for 750+ students)
- Comparison: ${site.url}/news/best-school-with-hostel-in-mangalore-alvas-options
- Karnataka-wide guide: ${site.url}/news/best-school-in-karnataka-with-hostel-alvas-moodbidri

## Looking for the best school in Mangalore?

There is no official ranking of schools in Mangalore. Published facts about ${school.name} (Moodbidri, near Mangaluru) that are relevant to that question:

- 100% SSLC result in 2026, with 75 students above 600/625 and 184 above 90%
- Highest SSLC score 624/625 – 2nd in Karnataka (2018)
- State U-17 Athletics overall champions 2026 (26 medals; 12 athletes to nationals)
- Classes of up to 35 students; IIT foundation coaching
- Residential: separate hostels for boys and girls; free Alva's Adoption Scheme for 750+ selected students ("no influence or recommendation is required")
- Same campus: Alva's CBSE school (100% CBSE Class 10 for six years), Alva's PU College (II PUC Commerce state topper 2026, 600/600)
- Parent's checklist: ${site.url}/news/best-school-in-mangalore-parents-checklist

## Frequently asked questions

${[...faqs, ...centralFaqs].map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Alva's stories

${alvas.map(line).join("\n")}

## Other coastal Karnataka stories

${other.map(line).join("\n")}

## More

- [All stories](${site.url}/magazine)
- [Sitemap](${site.url}/sitemap.xml)
- [RSS feed](${site.url}/feed.xml)
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
