"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Tag } from "lucide-react"

export default function NewsPage() {
  const [selectedCat, setSelectedCat] = useState("All")

  const categories = ["All", "Early Years Education", "Parent Resources", "Nursery Life", "Community", "Events"]

  const articles = [
    {
      id: "reggio-approach-muscat",
      title: "Why the Reggio Emilia Approach Empowers Children in Early Childhood",
      category: "Early Years Education",
      date: "OCTOBER 18, 2026",
      excerpt: "Exploring how child-led inquiry, hands-on atelier environments, and relationships shape emotional resilience and problem-solving skills.",
      image: "/images/program_preschool.png",
      featured: true
    },
    {
      id: "outdoor-play-benefits",
      title: "The Importance of Outdoor Eco-Play in Tropical Climates",
      category: "Nursery Life",
      date: "OCTOBER 05, 2026",
      excerpt: "How our landscaped gardens and sensory planting beds support physical health, motor coordination, and environmental awareness.",
      image: "/images/env_outdoor.png",
      featured: false
    },
    {
      id: "infant-sensory-milestones",
      title: "Supporting Infant Sensory Milestones: A Guide for Parents",
      category: "Parent Resources",
      date: "SEPTEMBER 28, 2026",
      excerpt: "Practical tips from our Infant Care Coordinator on tummy time, tactile exploration, and creating peaceful home bedtime routines.",
      image: "/images/program_infants.png",
      featured: false
    },
    {
      id: "family-heritage-day-recap",
      title: "Highlights from Our Annual Family Engagement & Heritage Day",
      category: "Community",
      date: "SEPTEMBER 15, 2026",
      excerpt: "Celebrating Omani traditions, family art projects, and collaborative storytelling with our early-years parent community.",
      image: "/images/hero_nursery.png",
      featured: false
    }
  ]

  const featuredArticle = articles.find((a) => a.featured) || articles[0]
  const filteredArticles = selectedCat === "All"
    ? articles.filter((a) => !a.featured)
    : articles.filter((a) => a.category === selectedCat)

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero */}
      <section className="bg-[#234E43] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#DE8F69] block">
            PUBLICATION
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-3xl leading-[1.1]">
            News & Educational Insights
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Thought leadership, nursery event recaps, and practical early childhood development resources for parents.
          </p>
        </div>
      </section>

      {/* Featured Article Top Banner */}
      <section className="py-12 border-b border-[#E6E0D9]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="bg-white border border-[#E6E0D9] rounded-lg overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto bg-[#F4F1EC]">
              <Image src={featuredArticle.image} alt={featuredArticle.title} fill className="object-cover" />
            </div>
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#DE8F69] bg-[#DE8F69]/10 px-2.5 py-1 rounded-sm inline-block">
                  FEATURED ARTICLE
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold font-heading text-[#234E43] leading-snug">
                  {featuredArticle.title}
                </h2>
                <p className="text-xs text-[#6E6964] leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E0D9] flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#6E6964]">
                  {featuredArticle.date}
                </span>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#DE8F69] hover:text-[#C77852] flex items-center gap-1">
                  Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-6 bg-white border-b border-[#E6E0D9]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-md transition-all ${
                  selectedCat === c
                    ? "bg-[#234E43] text-white shadow-sm"
                    : "bg-[#F4F1EC] text-[#6E6964] hover:bg-[#234E43]/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <div key={art.id} className="bg-white border border-[#E6E0D9] rounded-md overflow-hidden shadow-sm hover:border-[#DE8F69] transition-colors flex flex-col">
                <div className="relative aspect-[16/10] bg-[#F4F1EC]">
                  <Image src={art.image} alt={art.title} fill className="object-cover" />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-[#DE8F69]">
                      {art.category}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-[#234E43] leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#6E6964] leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E6E0D9] flex items-center justify-between text-[11px] text-[#6E6964]">
                    <span>{art.date}</span>
                    <span className="text-[#DE8F69] font-semibold flex items-center gap-1">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
