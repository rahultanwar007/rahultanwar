import { ContactForm } from "@/components/site/contact-form";
import { getSiteSettings } from "@/lib/queries/site";
import { Mail, Clock, MapPin, MessageSquare, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Contact & Project Inquiries | Rahul Tanwar",
  description:
    "Get in touch with Rahul Tanwar to discuss web development projects, startup MVPs, contract engineering, or freelance software opportunities.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const contactEmail = settings?.email || "tanwar.rahul95@gmail.com";

  const faqs = [
    {
      q: "What is your typical project turnaround time?",
      a: "Startup MVPs typically take between 2 to 4 weeks from specification to deployment. Feature sprints and consulting work can be scheduled on a weekly milestone basis.",
    },
    {
      q: "How do we handle payments and contracts?",
      a: "I work with milestone-based contracts with upfront deposits (typically 50% upfront, 50% upon final acceptance and code handover). Standard invoices are provided.",
    },
    {
      q: "Which time zones do you collaborate with?",
      a: "I am based in India (IST / UTC+5:30), but work with founders and engineering teams globally across US, UK, and European time zones with scheduled overlap hours.",
    },
    {
      q: "Will I own the code and intellectual property?",
      a: "Yes, 100%. Upon final milestone completion, all source code, documentation, repository access, and cloud resources are transferred entirely to your organization.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
      <div className="max-w-2xl space-y-4">
        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          Let&apos;s Connect
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Start a Conversation
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Whether you have an upcoming project, a product to build, or need assistance scaling your web application, I&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info & Details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Direct Contact Channels
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Email</div>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">
                    Response Guarantee
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    Within 24 Hours
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="h-9 w-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Location</div>
                  <div className="text-sm font-semibold text-slate-900">
                    India (UTC+5:30) • Remote Worldwide
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 flex items-center">
              <HelpCircle className="mr-2 h-4 w-4 text-blue-600" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5"
                >
                  <h3 className="text-xs font-bold text-slate-900">{f.q}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="mb-6 space-y-1">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <MessageSquare className="mr-2 h-4 w-4 text-blue-600" />
              Send a Project Message
            </h2>
            <p className="text-xs text-slate-500">
              Fill in your project details and I&apos;ll get back to you promptly.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

