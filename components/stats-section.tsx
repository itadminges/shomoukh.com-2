export function StatsSection() {
  const stats = [
    {
      value: "6–48 Months",
      label: "Age Range"
    },
    {
      value: "4",
      label: "Learning Programs"
    },
    {
      value: "Small Groups",
      label: "Individual Attention"
    },
    {
      value: "Reggio Emilia",
      label: "Inspired Approach"
    }
  ]

  return (
    <section className="bg-white border-b border-[#E2E6E7] shadow-sm relative z-20 py-8 lg:py-10 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E2E6E7]">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center text-center p-4 md:px-8 ${
                idx > 0 ? "pt-6 md:pt-4" : ""
              }`}
            >
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[#123B43] tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.15em] font-bold text-[#F0A080] mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
