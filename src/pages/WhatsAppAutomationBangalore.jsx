import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  Search,
  Layers,
  Cpu,
  TrendingUp,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import LiveAgentSimulator from "@/components/kinetic/LiveAgentSimulator";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import usePageClass from "@/experience/usePageClass";

const PHONE = "919972965677";
const WA_TEXT = encodeURIComponent(
  "Hello BrandMint AI, I would like a WhatsApp automation demo for my business in Bangalore."
);
const WHATSAPP = `https://wa.me/${PHONE}?text=${WA_TEXT}`;

const capabilities = [
  { num: "01", title: "Instant enquiry handling", body: "Greet incoming leads, collect key details and route conversations to the right team." },
  { num: "02", title: "Lead qualification", body: "Ask useful questions, capture confirmed answers and make follow-ups easier for your sales team." },
  { num: "03", title: "CRM & Google Sheets", body: "Connect approved workflows with your existing systems, where supported by the tools and APIs." },
  { num: "04", title: "Customer updates", body: "Send permitted order, appointment or service updates through appropriate WhatsApp messaging workflows." },
  { num: "05", title: "AI-assisted replies", body: "Handle routine questions with well-designed AI assistance and clear escalation boundaries." },
  { num: "06", title: "Human handoff", body: "Transfer conversations to your team when customers need personal attention or an exception arises." },
];

const processSteps = [
  { num: "01", label: "Discover", shortTag: "Audit enquiries", detail: "We understand your enquiries, team workload and existing tools.", metric: "Day 1", icon: Search },
  { num: "02", label: "Design", shortTag: "Map flows", detail: "We map the conversation journey, permissions and handoff rules.", metric: "Blueprint", icon: Layers },
  { num: "03", label: "Implement", shortTag: "Connect CRM", detail: "We connect the approved platform, integrations and message flows.", metric: "Live Setup", icon: Cpu },
  { num: "04", label: "Improve", shortTag: "Measure ROI", detail: "We test with real scenarios and refine based on measurable results.", metric: "Scale", icon: TrendingUp },
];

const faqs = [
  { q: "What is WhatsApp automation for business?", a: "It is a set of approved message flows, integrations and optional AI assistance that helps businesses handle enquiries, collect information, follow up appropriately and route conversations." },
  { q: "Do I need the WhatsApp Business Platform (API)?", a: "It depends on your use case and volume. Advanced multi-user integrations and certain automated messaging workflows may require WhatsApp Business Platform access through an eligible setup." },
  { q: "Can you connect WhatsApp with my CRM or Google Sheets?", a: "Often, yes, subject to your current software, available APIs, permissions and data handling requirements. We assess compatibility during discovery." },
  { q: "Can automation send promotional messages to everyone?", a: "No. Businesses must follow Meta's current WhatsApp policies, including applicable opt-in, template and customer-service window requirements. We design workflows around those rules." },
  { q: "How much does WhatsApp automation cost in Bangalore?", a: "Pricing depends on conversation volume, message types, integrations, AI requirements and ongoing support. Request a scoped proposal." },
  { q: "Can a person take over a chatbot conversation?", a: "Yes. Where supported by the selected platform, we design handoff rules so a team member handles sensitive, complex or high-value enquiries." },
];

export default function WhatsAppAutomationBangalore() {
  usePageClass("page-kinetic");

  useEffect(() => {
    const title = "WhatsApp Automation Company in Bangalore | BrandMint AI";
    const description =
      "WhatsApp automation services in Bangalore by BrandMint AI. Automate enquiries, lead qualification, CRM updates and human handoffs. Book a demo.";
    document.title = title;
    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, selector.includes("property=") ? "og:description" : "description");
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', "name", description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://brandmintai.io/whatsapp-automation-bangalore/";
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.id = "bmwa-structured-data";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": "https://brandmintai.io/whatsapp-automation-bangalore/#webpage",
          url: "https://brandmintai.io/whatsapp-automation-bangalore/",
          name: title,
          description,
          inLanguage: "en-IN",
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ],
    });
    document.getElementById(ld.id)?.remove();
    document.head.appendChild(ld);
    return () => {
      ld.remove();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="kinetic-main flex-grow bg-[#05060B] text-[#F4F7FB]">
        {/* Hero */}
        <section className="pt-28 sm:pt-32 pb-16 px-6 bg-[#05060B] k-grid-bg border-b border-white/[0.07]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2AF5B8] font-bold mb-3">
                <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
                WHATSAPP AUTOMATION · BANGALORE
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display k-heading leading-[1.06]">
                Every customer enquiry deserves{" "}
                <span className="k-text-gradient">an instant, connected response.</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Capture WhatsApp enquiries, qualify leads, sync your CRM and hand off to your team at the exact right moment.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book a WhatsApp Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-semibold"
                >
                  <span>Book Discovery Call</span>
                </Link>
              </div>
            </div>

            {/* Live Interactive WhatsApp Workflow right inside hero */}
            <LiveAgentSimulator
              defaultScenario="whatsapp-lead"
              eyebrow="LIVE WHATSAPP JOURNEY"
              title="Watch WhatsApp Automation Work Step-by-Step"
            />
          </div>
        </section>

        {/* Compact Capability Chips */}
        <section id="solutions" className="py-20 px-6 bg-[#070A13]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#2AF5B8] font-bold">
                WHAT WE BUILD
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display k-heading mt-1">
                Built around your workflow.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {capabilities.map((x) => (
                <article key={x.num} className="k-panel rounded-2xl p-6 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#2AF5B8]">{x.num}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#2AF5B8]" />
                  </div>
                  <h3 className="text-lg font-bold font-display k-heading">{x.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{x.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Implementation Pipeline */}
        <section id="process" className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="IMPLEMENTATION PROCESS"
              title="Simple for customers. Thoughtful underneath."
              steps={processSteps}
              simulateLabel="Animate Setup Flow"
            />
          </div>
        </section>

        {/* Expandable FAQs + Guides */}
        <section id="faq" className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-display k-heading mb-6">
              Quick Answers Before You Automate
            </h2>
            <div className="space-y-3">
              {faqs.map((x) => (
                <details key={x.q} className="k-panel rounded-2xl p-5 group">
                  <summary className="flex items-center justify-between cursor-pointer text-sm sm:text-base font-bold text-white list-none">
                    <span>{x.q}</span>
                    <ChevronDown className="w-4 h-4 text-[#2AF5B8] group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">{x.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400 flex flex-wrap gap-4">
              <a className="text-[#2AF5B8] hover:underline" href="/whatsapp-automation-for-small-businesses/">
                WhatsApp Automation Guide ↗
              </a>
              <a className="text-[#818CF8] hover:underline" href="/ai-agents-vs-workflow-automation/">
                AI Agents vs Workflow Automation ↗
              </a>
              <a className="text-[#2AF5B8] hover:underline" href="/ai-voice-agents-small-business/">
                AI Voice Agents Checklist ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
