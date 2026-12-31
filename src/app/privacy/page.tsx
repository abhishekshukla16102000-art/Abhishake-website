import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | SPS Nexus Tech",
  description: "How SPS Nexus Tech handles information submitted through its website and business enquiry channels.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <Navigation />
      <main className="flex-1 pt-32 pb-20 px-6 min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto bg-white p-10 md:p-16 rounded-2xl shadow-sm border border-slate-200">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-[#0f172a]">Privacy Policy</h1>
          <div className="max-w-none">
            
      <p className="text-slate-500 mb-8">Last updated: December 2026</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">1. Information We Collect</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">If you submit the project enquiry form, the information you provide is transmitted to SPS Nexus Tech through the website server and sent to the designated business mailbox using the configured email service. The website application does not currently maintain a separate CRM or lead database. The enquiry is retained in the receiving email account and related correspondence for as long as reasonably necessary to respond, manage the business relationship and meet applicable legal or record-keeping obligations. Please do not submit customer records, passwords, payment information or sensitive personal data.</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">2. How We Use Your Information</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">We use information we receive to respond to enquiries, assess potential customer support outsourcing or consulting requirements, communicate about a proposed project, and provide services where a separate agreement is in place. The website application does not maintain a separate CRM database; the business mailbox is the current record of the enquiry and related correspondence.</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">3. Information Sharing</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">To deliver website enquiries, information is processed by our website hosting provider and the email service configured for the business mailbox. These providers process information to deliver the service under their own terms and privacy notices. We may also disclose information where required by law or to protect our rights. We do not sell enquiry information.</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">4. Data Security</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">The enquiry endpoint validates submitted fields, restricts cross-origin submissions, uses a hidden anti-spam field and applies basic submission throttling. Email transmission is configured to use the SMTP security settings selected by the company. No internet transmission or storage method can be guaranteed to be completely secure.</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">5. Website Assistant</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">If you use the website assistant, the questions and messages you submit are sent to Vercel AI Gateway and the selected AI model provider to generate a response. This website does not currently save assistant conversations in its own database. Please do not submit passwords, payment details, or confidential personal or business information. Processing by Vercel and the model provider is subject to their respective privacy terms.</p>
      <h2 className="text-xl font-bold mt-8 mb-4 text-slate-800">6. Contact Us</h2>
      <p className="mb-4 text-slate-600 leading-relaxed">If you have any questions about this Privacy Policy, please contact us at <a href="mailto:abhishek@iabhishekshukla.com" className="text-sky-600 hover:underline">abhishek@iabhishekshukla.com</a>.</p>
    
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
