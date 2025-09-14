"use client"

import { useState } from "react"
import { Plus, Minus, Star } from "lucide-react"

export function FAQSection() {
  const [openItem, setOpenItem] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index)
  }

  const faqs = [
    {
      question: "How does Career2Craft's trained resume analysis work?",
      answer:
        "Our trained agent analyzes your resume against industry standards, ATS requirements, and job descriptions to identify strengths, weaknesses, and improvement opportunities. It provides specific, actionable feedback to help you optimize your resume for better results.",
    },
    {
      question: "Do I need to know how to write resumes to use Career2Craft?",
      answer:
        "Not at all! Career2Craft is designed for everyone, from complete beginners to experienced professionals. Our trained agent guides you through the entire process, from content creation to formatting, making it easy to create professional resumes and cover letters.",
    },
    {
      question: "Can I use Career2Craft for any industry or job type?",
      answer:
        "Yes! Career2Craft works across all industries and job levels. Our trained agent is trained on diverse professional profiles and can adapt its recommendations to match specific industry requirements, from tech and finance to healthcare and creative fields.",
    },
    {
      question: "How accurate is the knowledge gap analysis?",
      answer:
        "Our knowledge gap analysis compares your profile against ideal CVs for your target roles using advanced trained algorithms. It provides highly accurate insights into skills gaps and learning recommendations, helping you create a clear path to your career goals.",
    },
    {
      question: "Is my personal information secure on Career2Craft?",
      answer:
        "Absolutely. We use enterprise-grade security measures to protect your data. Your personal information is encrypted and never shared with third parties. You can also delete your data at any time through your account settings.",
    },
  ]

  return (
    <section id="faq" className="relative py-24 pb-80 min-h-screen">
      {/* Background blur effects */}
      <div className="bg-primary/20 absolute top-1/2 -right-20 z-[-1] h-64 w-64 rounded-full opacity-80 blur-3xl"></div>
      <div className="bg-primary/20 absolute top-1/2 -left-20 z-[-1] h-64 w-64 rounded-full opacity-80 blur-3xl"></div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-center">
          <div className="border-primary/40 text-primary inline-flex items-center gap-2 rounded-full border px-3 py-1 uppercase">
            <Star className="w-3 h-3" />
            <span className="text-sm">Faqs</span>
          </div>
        </div>

        <h2 className="mx-auto mt-6 max-w-xl text-center text-4xl font-medium md:text-[54px] md:leading-[60px]">
          Questions? We've got{" "}
          <span className="text-gradient-logo-multi">
            answers
          </span>
        </h2>

        <div className="mx-auto mt-12 max-w-4xl space-y-6 mb-20">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`from-secondary/40 to-secondary/10 rounded-2xl border border-white/10 bg-gradient-to-b p-6 shadow-[0px_2px_0px_0px_rgba(255,255,255,0.1)_inset] hover:border-white/20 transition-colors ${index === faqs.length - 1 ? 'mb-16' : ''}`}
            >
              <button
                className="flex w-full items-start justify-between text-left"
                onClick={() => toggleItem(index)}
              >
                <h3 className="font-medium pr-4">{faq.question}</h3>
                <div className="flex-shrink-0">
                  {openItem === index ? (
                    <Minus className="text-primary" size={24} />
                  ) : (
                    <Plus className="text-primary" size={24} />
                  )}
                </div>
              </button>
              
              {openItem === index && (
                <div className="mt-4 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
