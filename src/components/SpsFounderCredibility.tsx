import { Award, ArrowUpRight, BookOpen, BriefcaseBusiness, GraduationCap, Sparkles } from "lucide-react";

const profileLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-shukla-cx" },
  { label: "X", href: "https://x.com/Abhishek1610200" },
  { label: "Instagram", href: "https://www.instagram.com/cxai.leader" },
  { label: "Thinkers360", href: "https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" },
  { label: "YouTube", href: "https://www.youtube.com/@CXAILeader" },
  { label: "Topmate", href: "https://topmate.io/abhishek_shukla1610" },
  { label: "Book", href: "https://www.amazon.com/dp/B0HBVQQCXD" },
  { label: "E-book", href: "https://topmate.io/abhishek_shukla1610/new/I8kTKarXVh" },
];

const recognitions = [
  { label: "Thinkers360 recognition", field: "AI Ethics", image: "/certificates/thinkers360-ai-ethics.png", href: "https://www.thinkers360.com/tl/badge/33328/8763" },
  { label: "Thinkers360 recognition", field: "Customer Loyalty", image: "", href: "https://www.thinkers360.com/tl/badge/33328/9210" },
  { label: "Thinkers360 recognition", field: "Agile", image: "/certificates/thinkers360-agile.png", href: "https://www.thinkers360.com/tl/badge/33328/9211" },
  { label: "Thinkers360 recognition", field: "Leadership", image: "/certificates/thinkers360-leadership.png", href: "https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" },
];

const consultingAreas = [
  {
    title: "Customer experience strategy",
    text: "Customer journey reviews, voice of customer, repeat-contact reduction, service quality, escalation design and customer experience improvement.",
    href: "/customer-experience-consulting",
    link: "Explore CX consulting",
  },
  {
    title: "Contact centre and BPO advisory",
    text: "Operational reviews across service levels, AHT, FCR, QA, workforce planning, knowledge, SOPs, reporting and team performance.",
    href: "/contact-centre-bpo-consulting",
    link: "Explore contact centre advisory",
  },
  {
    title: "AI readiness and human-centred adoption",
    text: "Use-case discovery, workflow and data readiness, responsible AI considerations, human oversight and controlled pilot planning.",
    href: "/ai-readiness-consulting",
    link: "Explore AI readiness",
  },
  {
    title: "Operations, analytics and leadership",
    text: "Process improvement, MIS and KPI dashboards, governance, project leadership, capability building and practical change support.",
    href: "/business",
    link: "Explore business advisory",
  },
];

const careerHistory = [
  { period: "Jan 2025 to present", role: "CX & AI Project Leader", organisation: "Jobbers.io and Freelancer.com" },
  { period: "Apr 2024 to Dec 2024", role: "Team Leader, Operations", organisation: "IGT Solutions, Indigo Customer Experience" },
  { period: "Aug 2023 to Apr 2024", role: "Team Leader, Operations", organisation: "Air India, voice and non-voice operations" },
  { period: "Feb 2022 to Aug 2023", role: "Team Leader, Operations", organisation: "Flipkart Travel and ClearTrip GDS" },
  { period: "Apr 2020 to Feb 2022", role: "Team Leader, Operations", organisation: "Air India, fare desk and chargeback" },
  { period: "Aug 2019 to Apr 2020", role: "Associate, Operations", organisation: "Air India, domestic and international" },
];

const featuredCertificates = [
  {
    title: "Lean Six Sigma White Belt",
    issuer: "Council for Six Sigma Certification (CSSC)",
    date: "7 March 2026",
    image: "/certificates/lean-six-sigma.jpg",
  },
  {
    title: "Customer Experience Leadership",
    issuer: "LinkedIn Learning",
    date: "27 May 2026",
    image: "/certificates/linkedin-cx.png",
  },
  {
    title: "Effective Leadership",
    issuer: "HP LIFE, HP Foundation",
    date: "19 April 2026",
    image: "/certificates/hp-life.jpg",
  },
  {
    title: "The AI-Driven Project Manager",
    issuer: "LinkedIn Learning",
    date: "3 June 2026",
    image: "/certificates/linkedin-learning.jpg",
  },
  {
    title: "Knowledge Management Systems and Customer Analytics",
    issuer: "IBM SkillsBuild",
    date: "20 April 2026",
    image: "/certificates/ibm-skillsbuild.jpg",
  },
  {
    title: "YUVA AI For ALL",
    issuer: "TCS iON and IndiaAI",
    date: "17 July 2026",
    image: "/certificates/tcs-ion.jpg",
  },
];

const certificationGroups = [
  {
    heading: "Project management and process excellence",
    items: [
      "Fundamentals of Agile Project Management, Project Management Institute (PMI)",
      "Fundamentals of Predictive Project Management, Project Management Institute (PMI)",
    ],
  },
  {
    heading: "AI, technology and workplace learning",
    items: [
      "Career Essentials in Generative AI, Microsoft and LinkedIn",
      "Microsoft 365 Copilot for Work, Microsoft and LinkedIn",
      "Ethics in the Age of Generative AI, Microsoft and LinkedIn",
      "AI Literacy for Everyone, Microsoft and LinkedIn",
    ],
  },
  {
    heading: "Leadership, CX and professional development",
    items: [
      "Certified Expert in Leadership",
      "Customer Experience Leadership and Strategic Service Excellence",
      "Agile Project Management and Adaptive Leadership Practices",
    ],
  },
  {
    heading: "Industry training and project recognition",
    items: [
      "Certificate in Travel and Tourism, Skylark Institute of Travel",
      "Destination Training: Jordan and Orlando, Think Strawberries",
      "Orlando Destination Training, Think Strawberries",
      "Certificate of Achievement: Project Disha, 2019",
    ],
  },
];

export default function SpsFounderCredibility() {
  return (
    <>
      <section id="founder-credibility" className="scroll-mt-28 border-y border-[#e2eae5] bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16">
            <div className="relative mx-auto w-full max-w-[24rem]">
              <div className="overflow-hidden rounded-[1.25rem] bg-[#edf1ed]">
                <img
                  src="/images/abhishek-shukla-leadership-full.webp"
                  alt="Abhishek Shukla, Founder, Director and CEO of SPS Nexus Tech"
                  width={384}
                  height={426}
                  loading="lazy"
                  className="h-[24rem] w-full object-contain object-bottom sm:h-[28rem]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-b border-[#dfe8e3] pb-3">
                <div>
                  <p className="text-sm font-semibold text-[#14283f]">Abhishek Shukla</p>
                  <p className="mt-0.5 text-xs text-[#68798a]">Founder, Director &amp; CEO</p>
                </div>
                <a href="https://www.linkedin.com/in/abhishek-shukla-cx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-[#087f91] hover:text-[#075b67]">
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Founder profile and advisory</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl lg:text-[2.9rem]">
                Business improvement shaped by customer experience, operations and practical AI.
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[#5e6e80]">
                Abhishek brings more than seven years of experience across customer experience and operations, including travel, aviation and digital marketplace environments. His background includes leading voice and non-voice teams, strengthening service quality and compliance, improving customer workflows, and building performance reporting. Alongside his role at SPS Nexus Tech, he also offers independent consulting for organisations seeking clearer customer journeys, stronger service operations, better performance visibility and practical AI readiness.
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#718092]">
                Consulting is Abhishek’s individual professional advisory offering. It is distinct from SPS Nexus Tech’s contracted customer support and back-office delivery. His career experience and recognitions are not presented as SPS company awards, client endorsements or company delivery results.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2">
                <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#dce6df] bg-[#f8faf8] px-4 py-2.5 text-xs font-semibold text-[#24445a] hover:border-[#087f91]">
                  <Award size={15} className="text-[#087f91]" /> Thinkers360 profile <ArrowUpRight size={13} />
                </a>
                <span className="inline-flex items-center rounded-full bg-[#f2f6f3] px-4 py-2.5 text-xs font-semibold text-[#526779]">7+ years in CX and operations</span>
                <a href="https://www.amazon.com/dp/B0HBVQQCXD" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#f2f6f3] px-4 py-2.5 text-xs font-semibold text-[#526779] hover:text-[#087f91]">
                  <BookOpen size={14} /> Author, The Bridge You Become <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="mt-8 border-t border-[#e2eae5] pt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#87959f]">Find Abhishek online</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                  {profileLinks.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#536779] transition hover:text-[#087f91]">
                      {link.label} <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-[#e2eae5] pt-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#087f91]">Founder-led consulting</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#10243b] sm:text-3xl">Advisory for organisations improving customer and operational performance.</h3>
                <p className="mt-3 text-sm leading-7 text-[#667789]">Start with the business problem. The initial discussion helps determine whether the right next step is a CX review, an operational improvement, an AI readiness assessment or a separate outsourcing project.</p>
              </div>
              <a href="https://topmate.io/abhishek_shukla1610" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#09213e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#12395f]">
                Book a consulting conversation <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {consultingAreas.map((area) => (
                <article key={area.title} className="flex h-full flex-col rounded-2xl border border-[#e1e8e3] bg-[#fbfcfa] p-5">
                  <h4 className="text-base font-semibold leading-snug text-[#14283f]">{area.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#667789]">{area.text}</p>
                  <a href={area.href} className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#087f91] hover:text-[#075b67]">
                    {area.link} <ArrowUpRight size={13} />
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-[#dfe8e3] bg-[#f2f6f3] px-5 py-5 sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#087f91]">Consulting approach</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-5">
                {["Discover", "Diagnose", "Design", "Implement", "Improve"].map((step, index) => (
                  <div key={step} className="flex items-center gap-3 sm:block">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#087f91]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-semibold text-[#34495b]">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-[#e2eae5] pt-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#87959f]">Professional recognition</p>
                <h3 className="mt-1 text-xl font-semibold text-[#14283f]">Selected Thinkers360 badges and recognition</h3>
              </div>
              <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087f91] hover:text-[#075b67]">
                View full profile <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {recognitions.map((item) => (
                <a key={item.field} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[9.5rem] flex-col items-center justify-center rounded-xl border border-[#e1e8e3] bg-[#fbfcfa] p-3 text-center transition hover:-translate-y-0.5 hover:border-[#9ebeb1] hover:shadow-[0_8px_24px_rgba(20,40,63,0.06)]">
                  {item.image ? (
                    <img src={item.image} alt={`Thinkers360 recognition: ${item.field}`} width={96} height={96} loading="lazy" className="h-[4.5rem] w-[4.5rem] object-contain" />
                  ) : (
                    <div className="flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full border border-[#d8c18a] bg-[#f8f3e7] text-[#7b6127]">
                      <Award size={23} strokeWidth={1.5} />
                      <span className="mt-0.5 text-[10px] font-bold tracking-[0.1em]">T360</span>
                    </div>
                  )}
                  <span className="mt-2 text-[11px] font-semibold leading-4 text-[#34495b]">{item.label}</span>
                  <span className="text-[11px] leading-4 text-[#718092]">{item.field}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-28 border-b border-[#e2eae5] bg-[#f7f9f7] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">Credentials and professional development</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#10243b] sm:text-4xl">The learning behind the work.</h2>
            <p className="mt-4 text-sm leading-7 text-[#667789]">Selected certificates are displayed below and can be opened at full size. Additional learning, professional development and trainer registration are listed separately. These are Abhishek’s individual credentials, not company certifications held by SPS Nexus Tech.</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {featuredCertificates.map((certificate) => (
              <a
                key={certificate.title}
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-[#dfe8e3] bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,40,63,0.08)]"
              >
                <div className="flex h-44 items-center justify-center bg-white p-3">
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="border-t border-[#edf1ee] p-5">
                  <h3 className="text-sm font-semibold leading-5 text-[#14283f]">{certificate.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#667789]">{certificate.issuer}</p>
                  <p className="mt-1 text-xs text-[#819092]">{certificate.date}</p>
                  <p className="mt-3 text-xs font-semibold text-[#087f91]">Open certificate <ArrowUpRight size={12} className="ml-1 inline" /></p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {certificationGroups.map((group) => (
              <article key={group.heading} className="rounded-2xl border border-[#dfe8e3] bg-white p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-[#14283f]">{group.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-[#526477]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8ab936]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
            <article className="rounded-2xl border border-[#dfe8e3] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#087f91]"><GraduationCap size={19} /><h3 className="text-lg font-semibold text-[#14283f]">Education and trainer registration</h3></div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[#526477]">
                <li><strong className="text-[#34495b]">Diploma in Travel &amp; Tourism Management</strong><br />Skylark Institute of Travel</li>
                <li><strong className="text-[#34495b]">Registered Trainer</strong><br />Skill India Digital Hub (SIDH), registration TR688902</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-[#dfe8e3] bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#087f91]"><BriefcaseBusiness size={19} /><h3 className="text-lg font-semibold text-[#14283f]">Selected professional experience</h3></div>
              <p className="mt-3 text-sm leading-6 text-[#667789]">Roles and dates below describe Abhishek’s career history, not the operating history of SPS Nexus Tech.</p>
              <div className="mt-5 space-y-3">
                {careerHistory.map((item) => (
                  <div key={item.period} className="border-l-2 border-[#a8d544] pl-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#087f91]">{item.period}</p>
                    <p className="mt-1 text-sm font-semibold text-[#34495b]">{item.role}</p>
                    <p className="text-xs leading-5 text-[#718092]">{item.organisation}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-5 rounded-2xl border border-[#dfe8e3] bg-white p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#087f91]"><Sparkles size={19} /><h3 className="text-lg font-semibold text-[#14283f]">Selected individual work outcomes</h3></div>
            <p className="mt-2 text-xs leading-5 text-[#718092]">Examples taken from Abhishek’s own CV and employment history. They are not SPS Nexus Tech client case studies or company performance guarantees.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Up to 70", "team members supervised in an Air India operations role"],
                ["15%", "AHT reduction reported in Indigo CX operations"],
                ["Above 85%", "FCR reported in Indigo CX operations"],
                ["99%", "booking and refund accuracy reported in a travel operations role"],
              ].map(([value, text]) => (
                <div key={value + text} className="rounded-xl bg-[#f7f9f7] p-4">
                  <p className="text-2xl font-semibold tracking-tight text-[#10243b]">{value}</p>
                  <p className="mt-2 text-xs leading-5 text-[#667789]">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#dfe8e3] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-xs leading-6 text-[#718092]">Credential titles and dates are transcribed from the supplied CV. Where a separate verification URL or issuer was not included, the website does not imply independent verification. The CAWP artwork with a different or blank recipient name is not displayed as a personal earned certificate.</p>
            <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#087f91] hover:text-[#075b67]">
              View Thinkers360 profile <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
