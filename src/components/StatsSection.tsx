"use client";

import { useGetStatsQuery } from "@/lib/graphql/generated";

const StatsSection = () => {
  const { data } = useGetStatsQuery();

  const candidateCount = data?.candidateCount?.length ?? 0;
  const partyCount = data?.partyCount?.length ?? 0;
  const provinceCount = data?.provinceCount?.length ?? 0;

  const stats = [
    { value: candidateCount > 0 ? `${candidateCount}+` : "275+", label: "Candidate Profiles" },
    { value: provinceCount > 0 ? `${provinceCount}` : "7", label: "Provinces Covered" },
    { value: "50K+", label: "Informed Voters" },
    { value: partyCount > 0 ? `${partyCount}+` : "15+", label: "Political Parties" },
  ];

  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="font-serif text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
