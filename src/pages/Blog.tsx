
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import usePageClass from "@/experience/usePageClass";

type Article = {
  title: string;
  description: string;
  category: string;
  href: string;
};

const articles: Article[] = [
  {"title":"AI Lead Generation for Small Businesses in Bangalore","description":"A practical guide to finding, qualifying and following up with business leads using AI, CRM and measurable sales workflows in Bangalore.","category":"CRM Automation","href":"/ai-lead-generation-bangalore/"},
  {"title":"AI Marketing Automation for Small Businesses: A Practical Guide","description":"Learn how small businesses in Bangalore can automate content planning, lead capture, follow-ups and reporting while keeping human approval in place.","category":"Business Automation","href":"/ai-marketing-automation-small-business/"},
  { title: "How to Automate Meta Ads Lead Management with AI and CRM", description: "Learn how to connect Meta instant forms, CRM, AI lead qualification and sales follow-ups to measure qualified leads and customer acquisition.", category: "CRM Automation", href: "/meta-ads-lead-management-automation/" },
  { title: "WhatsApp Automation for Small Businesses in Bangalore: How to Stop Losing Leads", description: "Learn how Bangalore small businesses can manage WhatsApp enquiries, qualify leads, coordinate follow-ups and connect their sales tools.", category: "WhatsApp Automation", href: "/whatsapp-automation-for-small-businesses/" },
  {
    title: "AI Voice Agents for Small Businesses: Use Cases, Costs and Setup Checklist",
    description:
      "Learn where AI voice agents help small businesses, what they cost, which safeguards matter and how to launch a practical pilot.",
    category: "AI Solutions",
    href: "/ai-voice-agents-small-business/",
  },
  {
    title: "AI Agents vs Workflow Automation: What Should a Small Business Choose?",
    description:
      "Compare AI agents and workflow automation, with practical examples and a simple way to choose the right approach for your business.",
    category: "AI Solutions",
    href: "/ai-agents-vs-workflow-automation/",
  },
  {
    title: "7 Small Business Automation Ideas That Save Time",
    description:
      "Discover practical automation ideas that help small businesses save time, reduce repetitive work and improve everyday operations.",
    category: "Business Automation",
    href: "/small-business-automation-ideas/",
  },
  {
    title: "How to Build a WhatsApp Lead Follow-Up System for a Small Business",
    description:
      "Learn how to improve lead response, organize enquiries and build a more consistent WhatsApp follow-up process.",
    category: "WhatsApp Automation",
    href: "/whatsapp-lead-follow-up-system/",
  },
  {
    title: "AI Business Automation: Frequently Asked Questions",
    description:
      "Answers to common questions about AI automation, AI agents, business workflows and getting started with practical AI solutions.",
    category: "AI Solutions",
    href: "/ai-business-faq/",
  },
  {
    title: "How to Connect Website Leads, CRM, Email and WhatsApp Into One Workflow",
    description:
      "Explore how businesses can connect lead capture, CRM records, email notifications and WhatsApp conversations.",
    category: "CRM Automation",
    href: "/connect-website-leads-to-crm/",
  },
];

const categories = [
  "All Articles",
  "Business Automation",
  "WhatsApp Automation",
  "AI Solutions",
  "CRM Automation",
];

export default function Blog() {
  usePageClass("page-works");
  const [activeCategory, setActiveCategory] = useState("All Articles");

  const visibleArticles =
    activeCategory === "All Articles"
      ? articles
      : articles.filter(
          (article) => article.category === activeCategory
        );

  return (
    <div className="blog-works min-h-screen flex flex-col bg-[#fafbff] text-[#15182e]">
      <Navbar />

      <main className="flex-grow">
        {/* Hero: Our Works night with violet and mint glow */}
        <section className="blog-hero px-6 pb-20 pt-36 text-center">
          <div className="mx-auto max-w-4xl relative z-10">
            <span className="blog-chip">
              Insights &amp; Resources
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              AI Automation &amp; Business <em>Growth Blog</em>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 sm:text-lg">
              Practical guides on AI solutions, WhatsApp Business
              automation, CRM integrations and smarter workflows
              for growing businesses.
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="mx-auto w-full max-w-7xl px-6 py-16 pb-24">
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const selected = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={selected}
                  className={`blog-filter ${selected ? "is-selected" : ""}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {visibleArticles.map((article) => (
              <article
                key={article.href}
                className="blog-card flex h-full flex-col p-8"
              >
                <span className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#4230c5]">
                  {article.category}
                </span>

                <h2 className="text-2xl font-bold leading-snug text-[#15182e]">
                  {article.title}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-[#62677e]">
                  {article.description}
                </p>

                {/* Normal anchor keeps standalone article URLs intact */}
                <a
                  href={article.href}
                  className="blog-read mt-8 inline-flex w-fit items-center gap-2 font-semibold"
                >
                  Read Article
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="blog-cta px-6 py-20 text-center">
          <h2 className="text-3xl font-bold">
            Ready to Automate Your Business?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7">
            Explore practical AI automation, WhatsApp workflows
            and CRM solutions designed for business growth.
          </p>

          <Link
            to="/solutions"
            className="works-button mt-7"
          >
            Explore Our Solutions <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/contact" className="blog-cta-link mt-7">
            Talk to Us
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}