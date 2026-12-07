import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Layers,
  Cpu,
  TrendingUp,
  PhoneCall,
  MessageSquare,
  Headphones,
  UserCheck,
  Workflow,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import CTA from "@/components/sections/CTA";
import LiveAgentSimulator from "@/components/kinetic/LiveAgentSimulator";
import KineticFlowPipeline from "@/components/kinetic/KineticFlowPipeline";
import usePageClass from "@/experience/usePageClass";

const services = [
  { title: "AI Voice Agents", description: "Answer calls 24/7, capture enquiries and route requests to your team.", icon: PhoneCall },
  { title: "WhatsApp AI Agents", description: "Respond to WhatsApp enquiries, collect requirements and follow up automatically.", icon: MessageSquare },
  { title: "AI Support Agents", description: "Resolve routine customer questions and escalate complex issues cleanly.", icon: Headphones },
  { title: "Lead Qualification Agents", description: "Ask smart questions, score fit and prepare sales-ready CRM records.", icon: UserCheck },
  { title: "AI Workflow Automation", description: "Connect repetitive business tasks across CRM, Sheets and calendars.", icon: Workflow },
  { title: "Custom AI Agents", description: "Tailored around your exact internal tools, rules and oversight boundaries.", icon: Sparkles },
];

const processSteps = [
  { num: "01", label: "Workflow Assessment", shortTag: "Identify ROI", detail: "Understand your business requirements and identify suitable automation tasks.", metric: "Audit", icon: Search },
  { num: "02", label: "Solution Design", shortTag: "Guardrails", detail: "Define the AI agent's responsibilities, system integrations and human oversight.", metric: "Architecture", icon: Layers },
  { num: "03", label: "Build & Testing", shortTag: "Edge cases", detail: "Configure the workflow and test expected scenarios and exceptions.", metric: "QA", icon: Cpu },
  { num: "04", label: "Deploy & Improve", shortTag: "Live telemetry", detail: "Introduce the solution and improve performance using real feedback.", metric: "Scale", icon: TrendingUp },
];

const industries = [
  "Clinics & Healthcare",
  "Real Estate",
  "Educational Institutions",
  "Retail & E-commerce",
  "Professional Services",
  "Growing SMBs",
];

const faqs = [
  {
    question: "What is an AI agent for business?",
    answer:
      "An AI agent is software that uses artificial intelligence to interpret requests and perform defined tasks such as handling enquiries, qualifying leads and updating your CRM.",
  },
  {
    question: "Can AI agents integrate with WhatsApp?",
    answer:
      "Yes. AI agents connect to supported WhatsApp Business messaging workflows, subject to platform permissions and integration setup.",
  },
  {
    question: "Can AI agents connect with our CRM?",
    answer:
      "Yes. AI agents integrate with compatible CRM systems and Google Sheets to log leads, update records and trigger follow-ups.",
  },
  {
    question: "How much does AI agent development cost?",
    answer:
      "Cost depends on workflow complexity, integrations, usage and ongoing support. BrandMint AI scopes your exact workflow first.",
  },
  {
    question: "Can AI agents replace our employees?",
    answer:
      "AI agents handle repetitive tasks and support employees — sensitive, complex or high-value conversations escalate directly to your human team.",
  },
];

export default function AIAgentsBangalore() {
  usePageClass("page-kinetic");

  return (
    <>
      <Navbar />
      <main className="kinetic-main min-h-screen bg-[#05060B] text-white">
        {/* HERO + LIVE SIMULATOR */}
        <section className="pt-28 sm:pt-32 pb-16 px-6 bg-[#05060B] k-grid-bg border-b border-white/[0.07]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-12">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#2AF5B8] font-bold mb-3">
                <span className="w-2 h-2 rounded-full bg-[#2AF5B8]" />
                AI AGENTS FOR BUSINESS AUTOMATION
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display k-heading leading-[1.06]">
                AI Agents Company in <span className="k-text-gradient">Bangalore</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Automate customer enquiries, voice calls, lead qualification and workflows with practical AI agents built around your operations.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2AF5B8] hover:bg-[#52FAD0] text-[#05060B] text-sm font-bold shadow-[0_0_26px_-6px_#2AF5B8]"
                >
                  <span>Book an AI Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/whatsapp-automation-bangalore"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-semibold"
                >
                  <span>WhatsApp Automation</span>
                </Link>
              </div>
            </div>

            <LiveAgentSimulator
              defaultScenario="voice-agent"
              eyebrow="LIVE AGENT COMMAND CENTER"
              title="Watch Voice, WhatsApp & Escalation Agents Run Live"
            />
          </div>
        </section>

        {/* AGENT TYPES */}
        <section className="py-20 px-6 bg-[#070A13]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#818CF8] font-bold">
                MODULAR AI WORKFORCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-display k-heading mt-1">
                AI Agent Development Services in Bangalore
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="k-panel rounded-2xl p-6 hover:border-[#2AF5B8]/40 transition-all flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2AF5B8]/10 border border-[#2AF5B8]/30 flex items-center justify-center text-[#2AF5B8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold font-display k-heading">{service.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{service.description}</p>
                  </article>
                );
              })}
            </div>

            {/* Compact Industries Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono uppercase text-slate-400 mr-2">Built for:</span>
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-200 font-medium"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 4-STEP DEPLOYMENT PIPELINE */}
        <section className="py-20 px-6 bg-[#05060B] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto">
            <KineticFlowPipeline
              eyebrow="DEPLOYMENT PIPELINE"
              title="Our AI Agent Implementation Process"
              steps={processSteps}
              simulateLabel="Animate Deployment"
            />
          </div>
        </section>

        {/* EXPANDABLE FAQS + LEARNING LINKS */}
        <section className="py-20 px-6 bg-[#070A13] border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-display k-heading mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="k-panel rounded-2xl p-5 group">
                  <summary className="flex items-center justify-between cursor-pointer text-sm sm:text-base font-bold text-white list-none">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-[#2AF5B8] group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400 flex flex-wrap gap-4">
              <Link to="/solutions" className="text-[#2AF5B8] hover:underline">
                Business Automation Services →
              </Link>
              <a className="text-[#818CF8] hover:underline" href="/ai-voice-agents-small-business/">
                AI Voice Agents Checklist ↗
              </a>
              <a className="text-[#2AF5B8] hover:underline" href="/ai-agents-vs-workflow-automation/">
                AI Agents vs Workflow Automation ↗
              </a>
            </div>
          </div>
        </section>

        <CTA
          title="Discuss Your AI Agent Requirements"
          subtitle="Tell us which enquiries or workflows slow your team down — we'll map a practical AI agent around them."
          buttonText="Contact BrandMint AI"
        />
      </main>
      <Footer />
    </>
  );
}
