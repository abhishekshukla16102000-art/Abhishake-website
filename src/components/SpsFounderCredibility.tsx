import { Award, ArrowUpRight, BookOpen, Instagram, Linkedin, Youtube } from "lucide-react";

const profileLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/in/abhishek-shukla-cx", icon: Linkedin },
  { label: "X", href: "https://x.com/Abhishek1610200" },
  { label: "Instagram", href: "https://www.instagram.com/cxai.leader?igsh=ZzUzMDNod3l3cTRq", icon: Instagram },
  { label: "Thinkers360", href: "https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" },
  { label: "YouTube", href: "https://www.youtube.com/@CXAILeader", icon: Youtube },
  { label: "Topmate", href: "https://topmate.io/abhishek_shukla1610" },
  { label: "Book", href: "https://www.amazon.com/dp/B0HBVQQCXD", icon: BookOpen },
  { label: "E-book", href: "https://topmate.io/abhishek_shukla1610/new/I8kTKarXVh" },
];

const recognitions = [
  {
    name: "Top 50 Thought Leader",
    field: "AI Ethics",
    image: "/certificates/thinkers360-ai-ethics.png",
    href: "https://www.thinkers360.com/tl/badge/33328/8763",
  },
  {
    name: "Top 50 Thought Leader",
    field: "Customer Loyalty",
    image: "",
    href: "https://www.thinkers360.com/tl/badge/33328/9210",
  },
  {
    name: "Top Voice",
    field: "Agile",
    image: "/certificates/thinkers360-agile.png",
    href: "https://www.thinkers360.com/tl/badge/33328/9211",
  },
  {
    name: "Top Voice",
    field: "Leadership",
    image: "/certificates/thinkers360-leadership.png",
    href: "https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader",
  },
];

export default function SpsFounderCredibility() {
  return (
    <section id="founder-credibility" className="scroll-mt-28 border-b border-[#e2eae5] bg-white px-5 py-16 sm:px-8 sm:py-20">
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
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087f91]">The person behind the partnership</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#10243b] sm:text-4xl lg:text-[2.9rem]">
              A founder who understands the work behind every customer conversation.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#5e6e80]">
              Abhishek brings more than seven years of professional experience across customer experience and operations, including work connected with travel, aviation and digital marketplace environments. He leads the company’s client conversations, business direction and project discovery.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#718092]">
              These recognitions and experience reflect Abhishek’s individual professional journey. They are not presented as company awards, client endorsements or SPS Nexus Tech delivery results.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#dce6df] bg-[#f8faf8] px-4 py-2.5 text-xs font-semibold text-[#24445a] hover:border-[#087f91]">
                <Award size={15} className="text-[#087f91]" /> Thinkers360 Certified Expert in Leadership <ArrowUpRight size={13} />
              </a>
              <span className="inline-flex items-center rounded-full bg-[#f2f6f3] px-4 py-2.5 text-xs font-semibold text-[#526779]">7+ years in CX &amp; operations</span>
              <a href="https://www.amazon.com/dp/B0HBVQQCXD" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#f2f6f3] px-4 py-2.5 text-xs font-semibold text-[#526779] hover:text-[#087f91]">
                <BookOpen size={14} /> Author, The Bridge You Become <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="mt-9">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#87959f]">Professional recognition</p>
                  <h3 className="mt-1 text-lg font-semibold text-[#14283f]">Selected Thinkers360 badges</h3>
                </div>
                <a href="https://www.thinkers360.com/tl/AbhishekShuklaCXandAILeader" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087f91] hover:text-[#075b67]">
                  View full profile <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {recognitions.map((item) => (
                  <a key={item.field} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[9.5rem] flex-col items-center justify-center rounded-xl border border-[#e1e8e3] bg-[#fbfcfa] p-3 text-center transition hover:-translate-y-0.5 hover:border-[#9ebeb1] hover:shadow-[0_8px_24px_rgba(20,40,63,0.06)]">
                    {item.image ? (
                      <img src={item.image} alt={`Thinkers360 ${item.name}: ${item.field} badge`} width={96} height={96} loading="lazy" className="h-[4.5rem] w-[4.5rem] object-contain" />
                    ) : (
                      <div className="flex h-[4.5rem] w-[4.5rem] flex-col items-center justify-center rounded-full border border-[#d8c18a] bg-[#f8f3e7] text-[#7b6127]">
                        <Award size={23} strokeWidth={1.5} />
                        <span className="mt-0.5 text-[10px] font-bold tracking-[0.1em]">TOP 50</span>
                      </div>
                    )}
                    <span className="mt-2 text-[11px] font-semibold leading-4 text-[#34495b]">{item.name}</span>
                    <span className="text-[11px] leading-4 text-[#718092]">{item.field}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#e2eae5] pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#87959f]">Find Abhishek online</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                {profileLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#536779] transition hover:text-[#087f91]">
                    {link.icon ? <link.icon size={15} aria-hidden="true" /> : null}
                    {link.label} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
