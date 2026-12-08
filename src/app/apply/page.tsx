import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Mail,
  Users,
} from "lucide-react";
import { APPLY_CONFIG, APPLY_ROLES } from "@/lib/apply";

export const metadata: Metadata = {
  title: "Apply for 2027 Committee",
  description:
    "The IEEE Student Branch IOE - Pulchowk invites IEEE Student Members at Pulchowk Campus to apply for 2027 Committee, Officer, and Subcommittee positions.",
  openGraph: {
    title: "Call for 2027 Committee Members | IEEE Pulchowk Student Branch",
    description:
      "Apply for Officer, Coordinator, Lead, and Subcommittee positions for the 2027 tenure at IEEE Student Branch IOE - Pulchowk.",
  },
};

export default function ApplyPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ieee-blue/10 text-ieee-blue text-xs font-bold uppercase tracking-widest mb-4">
            <Calendar size={14} />
            <span>
              {APPLY_CONFIG.tenure} Tenure · Deadline: {APPLY_CONFIG.deadline}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            {APPLY_CONFIG.headline}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {APPLY_CONFIG.intro}
          </p>
          <div className="mt-8">
            <a
              href={APPLY_CONFIG.formUrl}
              target="_blank"
              rel="noreferrer"
              title="Opens the application form in a new tab"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ieee-blue text-white rounded-full text-lg font-bold shadow-lg shadow-ieee-blue/25 hover:bg-ieee-dark transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>Apply Now</span>
              <ExternalLink size={18} className="opacity-85" />
            </a>
          </div>
        </div>

        {/* At-a-glance Eligibility, Screening & Interview Format */}
        <div className="grid gap-6 md:grid-cols-3 mb-14">
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6">
            <div className="flex items-center gap-2.5 text-ieee-blue font-bold text-sm uppercase tracking-wider mb-3">
              <CheckCircle2 size={18} />
              <h2>Eligibility Criteria</h2>
            </div>
            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              {APPLY_CONFIG.generalEligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6">
            <div className="flex items-center gap-2.5 text-ieee-blue font-bold text-sm uppercase tracking-wider mb-3">
              <ClipboardCheck size={18} />
              <h2>Screening Process</h2>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Applicants will be evaluated through an interview to assess:
            </p>
            <ul className="space-y-1.5 text-sm text-gray-700 list-disc pl-5">
              {APPLY_CONFIG.screeningCriteria.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6">
            <div className="flex items-center gap-2.5 text-ieee-blue font-bold text-sm uppercase tracking-wider mb-3">
              <Users size={18} />
              <h2>Interview Format</h2>
            </div>
            <div className="space-y-3 text-sm">
              {APPLY_CONFIG.interviewFormats.map((format) => (
                <div key={format.mode}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900">
                      {format.mode}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-ieee-blue/10 text-ieee-blue">
                      {format.badge}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-0.5">{format.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Roles and Eligibility Criteria
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Listed in no hierarchical order. Read about each role before
              applying—you may select more than one role in the form.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APPLY_ROLES.map((role) => (
            <Link
              key={role.slug}
              href={`/apply/${role.slug}`}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 hover:border-ieee-blue hover:shadow-lg transition-[border-color,box-shadow] duration-200"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-ieee-blue mb-2">
                {role.category}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {role.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 grow">
                {role.shortDescription}
              </p>
              <span className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gray-900 text-white text-sm font-semibold group-hover:bg-ieee-blue transition-colors">
                <span>View Role Description</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </Link>
          ))}
        </div>

        {/* Notes & Guidelines */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Committee &amp; Subcommittee Expectations
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {APPLY_CONFIG.committeeNote}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Note to All Applying Volunteers
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5 leading-relaxed">
              {APPLY_CONFIG.volunteerNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href={APPLY_CONFIG.formUrl}
            target="_blank"
            rel="noreferrer"
            title="Opens the application form in a new tab"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ieee-blue text-white rounded-full text-lg font-bold shadow-lg shadow-ieee-blue/25 hover:bg-ieee-dark transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <span>Apply for 2027 Committee</span>
            <ExternalLink size={18} className="opacity-85" />
          </a>
          <p className="text-sm font-medium text-gray-700 mt-4">
            Application Deadline: {APPLY_CONFIG.deadline}
          </p>
          <p className="text-sm text-gray-500 mt-2 inline-flex items-center justify-center gap-1.5">
            <Mail size={14} />
            <span>For more details:</span>
            <a
              href={`mailto:${APPLY_CONFIG.contactEmail}`}
              className="underline hover:text-ieee-blue"
            >
              {APPLY_CONFIG.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
