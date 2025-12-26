interface Stat {
  value: string;
  label: string;
  description?: string;
}

interface StatsSectionProps {
  stats?: Stat[];
  backgroundColor?: string;
}

export function StatsSection({
  stats = [
    { value: "15+", label: "Years Experience", description: "In food service industry" },
    { value: "500+", label: "Enterprise Clients", description: "Across multiple sectors" },
    { value: "50K+", label: "Daily Orders", description: "Processed efficiently" },
    { value: "99.8%", label: "Client Satisfaction", description: "Consistent quality" },
  ],
  backgroundColor = "bg-slate-900",
}: StatsSectionProps) {
  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-white mb-2">{stat.value}</div>
              <div className="text-slate-300 mb-1">{stat.label}</div>
              {stat.description && (
                <div className="text-sm text-slate-500">{stat.description}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
