import { siteConfig } from "@/config";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <section aria-labelledby="company-information-heading" className="mb-14 rounded-2xl border border-slate-700 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Corporate information</p>
              <h2 id="company-information-heading" className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                SPS Nexus Tech Private Limited
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                An India-based BPO and customer operations company delivering human-led customer support, contact centre and back-office outsourcing services.
              </p>
              <p className="mt-3 text-sm text-slate-400">
                CIN: U82200DL2026PTC473526 <span className="mx-2 text-slate-600">•</span> Incorporated: 21 December 2026
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Registered office: T-Hut-1, Opp. C-1-132, Lajpat Nagar-I, New Delhi, Delhi 110024, India
              </p>
            </div>
            <a
              href="https://companies.dubleu.co/company/sps-nexus-tech-private-limited-U82200DL2026PTC473526"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-cyan-300/50 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-200 hover:bg-cyan-300/10 hover:text-white lg:self-center"
            >
              View Company Profile <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="mt-5 border-t border-slate-700 pt-4 text-xs leading-5 text-slate-500">
            Public company profile and company information. For statutory verification, refer to the Ministry of Corporate Affairs records.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <p className="text-sm text-slate-400 max-w-md mb-6">
              CX & AI Leader | Consultant | Project Leader | Author
            </p>
            <div className="flex items-center flex-wrap gap-4">
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">LinkedIn</a>
              <a href={siteConfig.social.twitter} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">X (Twitter)</a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">Instagram</a>
              <a href={siteConfig.social.thinkers360} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">Thinkers360</a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">YouTube</a>
              <a href={siteConfig.social.topmate} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">Topmate</a>
              <a href={siteConfig.book.link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">Book</a>
              <a href="https://topmate.io/abhishek_shukla1610/new/I8kTKarXVh" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition">E-Book</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#organizations" className="hover:text-white transition">Organizations</Link></li>
              <li><Link href="#professionals" className="hover:text-white transition">Professionals</Link></li>
              <li><Link href="#talent" className="hover:text-white transition">Talent & Hiring</Link></li>
              <li><Link href="#collaborations" className="hover:text-white transition">Collaborations</Link></li>
              <li><Link href="#resources" className="hover:text-white transition">Resources</Link></li>
              <li><Link href="#book" className="hover:text-white transition">Book</Link></li>
              <li><Link href="#insights" className="hover:text-white transition">Insights</Link></li>
              <li><Link href="#about" className="hover:text-white transition">About</Link></li>
              <li><Link href="#contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white transition">Disclaimer</Link></li>
              <li><Link href="/refund" className="hover:text-white transition">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {currentYear} SPS Nexus Tech Pvt. Ltd. All rights reserved.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
