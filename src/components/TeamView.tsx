"use client";

import React, { useState } from "react";
import MemberCard from "@/components/member-card";
import type { TeamData } from "@/lib/team";

export function TeamView({ data }: { data: Record<string, TeamData> }) {
  const years = Object.keys(data).sort((a, b) => b.localeCompare(a));
  const [selectedYear, setSelectedYear] = useState(years[0] ?? "");
  const currentData = data[selectedYear];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
            Our Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-10">
            The dedicated individuals working behind the scenes to drive
            innovation and foster a community of excellence.
          </p>

          {/* Year Selector */}
          {years.length > 0 && (
            <div className="relative inline-block text-left">
              <div className="flex items-center justify-center gap-4 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      selectedYear === year
                        ? "bg-ieee-blue text-white shadow-md"
                        : "text-gray-500 hover:text-ieee-blue hover:bg-white"
                    }`}
                  >
                    Committee {year}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {!currentData ? (
          <p className="text-center text-gray-500">No team members yet.</p>
        ) : (
          <div key={selectedYear} className="animate-fade-in-up">
            {/* Executive Committee Section (Officers) */}
            {currentData.officers.length > 0 && (
              <section className="mb-24">
                <div className="flex items-center mb-10">
                  <h2 className="text-2xl font-bold text-ieee-dark pr-4 bg-white z-10">
                    Executive Officers
                  </h2>
                  <div className="h-px bg-gray-200 flex-grow"></div>
                </div>

                {/* Chair & Vice Chair Highlight */}
                <div className="flex justify-center mb-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-2/3 lg:w-1/2">
                    {currentData.officers.slice(0, 2).map((member) => (
                      <div key={member.id} className="h-full">
                        <MemberCard member={member} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rest of Officers */}
                <div className="flex flex-wrap justify-center gap-6">
                  {currentData.officers.slice(2).map((member) => (
                    <div
                      key={member.id}
                      className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
                    >
                      <MemberCard member={member} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Senior Executive Members */}
            {currentData.seniorExecs.length > 0 && (
              <section className="mb-24">
                <div className="flex items-center mb-10">
                  <h2 className="text-2xl font-bold text-ieee-dark pr-4 bg-white z-10">
                    Senior Executives
                  </h2>
                  <div className="h-px bg-gray-200 flex-grow"></div>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                  {currentData.seniorExecs.map((member) => (
                    <div
                      key={member.id}
                      className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                    >
                      <MemberCard member={member} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Committees */}
            {currentData.committees.map((committee, cIdx) => (
              <section key={cIdx} className="mb-20 last:mb-0">
                <div className="flex items-center mb-8">
                  <h2 className="text-2xl font-bold text-ieee-dark pr-4 bg-white z-10">
                    {committee.title}
                  </h2>
                  <div className="h-px bg-gray-200 flex-grow"></div>
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                  {committee.members.map((member) => (
                    <div
                      key={member.id}
                      className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-20px)]"
                    >
                      <MemberCard member={member} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
