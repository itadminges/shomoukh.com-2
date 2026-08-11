"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Tag, Sparkles, X } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

interface Article {
  id: string
  title: string
  category: string
  date: string
  excerpt: string
  content: string
  image: string
  featured?: boolean
}

export default function NewsPage() {
  const [selectedCat, setSelectedCat] = useState("All")
  const [activeArticle, setActiveArticle] = useState<Article | null>(null)

  const categories = ["All", "Early Years Education", "Parent Resources", "Nursery Life", "Community", "Events"]

  const articles: Article[] = [
    {
      id: "reggio-approach-muscat",
      title: "Why the Reggio Emilia Approach Empowers Children in Early Childhood",
      category: "Early Years Education",
      date: "OCTOBER 18, 2026",
      excerpt: "Exploring how child-led inquiry, hands-on atelier environments, and relationships shape emotional resilience and problem-solving skills.",
      content:
        "The Reggio Emilia philosophy views children as strong, capable researchers full of potential. In our Muscat nursery ateliers, children experiment with light, shadow, clay, and natural organic materials. Guided by attentive educators, children express their ideas through 100 languages of learning, developing confidence and critical thinking skills early in life.",
      image: "/images/program_preschool.png",
      featured: true
    },
    {
      id: "outdoor-play-benefits",
      title: "The Importance of Outdoor Eco-Play in Tropical Climates",
      category: "Nursery Life",
      date: "OCTOBER 05, 2026",
      excerpt: "How our landscaped gardens and sensory planting beds support physical health, motor coordination, and environmental awareness.",
      content:
        "Daily outdoor play in our shaded garden ateliers allows children to connect with nature, build gross motor coordination on balance apparatus, and investigate organic plant growth. Outdoor learning promotes social collaboration and physical well-being.",
      image: "/images/env_outdoor.png",
      featured: false
    },
    {
      id: "infant-sensory-milestones",
      title: "Supporting Infant Sensory Milestones: A Guide for Parents",
      category: "Parent Resources",
      date: "SEPTEMBER 28, 2026",
      excerpt: "Practical tips from our Infant Care Coordinator on tummy time, tactile exploration, and creating peaceful home bedtime routines.",
      content:
        "Infant sensory development thrives on gentle, responsive interactions. Our Infant Care Coordinator shares insights on tummy time, sensory materials, acoustic exploration, and maintaining individualized sleep routines matching home schedules.",
      image: "/images/program_infants.png",
      featured: false
    },
    {
      id: "family-heritage-day-recap",
      title: "Highlights from Our Annual Family Engagement & Heritage Day",
      category: "Community",
      date: "SEPTEMBER 15, 2026",
      excerpt: "Celebrating Omani traditions, family art projects, and collaborative storytelling with our early-years parent community.",
      content:
        "Our Family Heritage Day brought together parents, educators, and children for a joyful celebration of Omani culture, interactive clay sculpting, and family storytelling in the central piazza.",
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
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              NURSERY NEWS & INSIGHTS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            News & Educational Insights
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Educational research, nursery event recaps, and practical early childhood development resources for parents.
          </p>
        </div>
      </section>

      {/* Featured Article Banner */}
      <section className="py-12 border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="bg-white border border-[#E2E6E7] rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 hover:border-[#F0A080] transition-colors">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto bg-[#123B43]/5">
              <Image src={featuredArticle.image} alt={featuredArticle.title} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </div>
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0A080] bg-[#FBE8DF] px-3 py-1 rounded-full inline-block">
                  FEATURED ARTICLE
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold font-heading text-[#123B43] leading-snug">
                  {featuredArticle.title}
                </h2>
                <p className="text-xs text-[#385E65] leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E6E7] flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#123B43]">
                  {featuredArticle.date}
                </span>
                <button
                  onClick={() => setActiveArticle(featuredArticle)}
                  className="text-xs uppercase tracking-wider font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-6 bg-white border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-full transition-all ${
                  selectedCat === c
                    ? "bg-[#123B43] text-white shadow-sm ring-1 ring-[#F0A080]/40"
                    : "bg-[#F5F6F6] text-[#385E65] hover:bg-[#FBE8DF] hover:text-[#123B43]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 lg:py-24 border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className="bg-white border border-[#E2E6E7] rounded-2xl overflow-hidden shadow-sm hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer group"
              >
                <div className="relative aspect-[16/10] bg-[#123B43]/5">
                  <Image src={art.image} alt={art.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0A080] bg-[#FBE8DF] px-2.5 py-0.5 rounded-full inline-block">
                      {art.category}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-[#123B43] leading-snug group-hover:text-[#F0A080] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E2E6E7] flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#123B43]">{art.date}</span>
                    <span className="text-[#F0A080] font-bold flex items-center gap-1">
                      Read <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Article Dialog Modal */}
      {activeArticle && (
        <Dialog open={!!activeArticle} onOpenChange={() => setActiveArticle(null)}>
          <DialogContent className="max-w-2xl bg-white p-8 rounded-2xl border border-[#E2E6E7] text-[#123B43]">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#F0A080] bg-[#FBE8DF] px-3 py-1 rounded-full inline-block">
                {activeArticle.category}
              </span>
              <h2 className="text-2xl font-bold font-heading">{activeArticle.title}</h2>
              <span className="text-xs text-[#385E65] block">{activeArticle.date}</span>
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden my-4 border border-[#E2E6E7]">
                <Image src={activeArticle.image} alt={activeArticle.title} fill sizes="(min-width: 768px) 672px, 100vw" className="object-cover" />
              </div>
              <p className="text-sm text-[#385E65] leading-relaxed">{activeArticle.content}</p>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
