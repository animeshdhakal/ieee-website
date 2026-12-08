import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { APPLY_CONFIG, APPLY_ROLES, getApplyRoleBySlug } from "@/lib/apply";

export function generateStaticParams() {
  return APPLY_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getApplyRoleBySlug(slug);
  if (!role) return { title: "Role Not Found" };

  return {
    title: `${role.title} — 2027 Committee`,
    description: role.shortDescription,
    openGraph: {
      title: `${role.title} | 2027 Committee Application`,
      description: role.shortDescription,
    },
  };
}

export default async function ApplyRolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getApplyRoleBySlug(slug);
  if (!role) notFound();

  return (
    <div className="pt-28 pb-20 min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/apply"
          className="inline-flex items-center text-gray-500 hover:text-ieee-blue transition-colors mb-8 group text-sm font-medium"
        >
          <ArrowLeft
            size={16}
            className="mr-2 group-hover:-translate-x-1 transition-transform"
          />
          All roles
        </Link>

        <p className="text-xs font-semibold uppercase tracking-wider text-ieee-blue">
          {role.category} · {APPLY_CONFIG.tenure} Tenure
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6 tracking-tight">
          {role.title}
        </h1>

        <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
          {role.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Responsibilities &amp; Expectations
          </h2>
          <ul className="list-disc pl-6 space-y-2.5 text-gray-700 leading-relaxed">
            {role.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Eligibility Criteria
          </h2>
          <ul className="list-disc pl-6 space-y-2.5 text-gray-700 leading-relaxed">
            {role.eligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-base font-bold text-gray-900 mb-2">
            General Requirements &amp; Interview Info
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-600">
            {APPLY_CONFIG.generalEligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>
              Offline interviews at the IEEE Pulchowk Office (behind the Dean’s
              Office, beside the Badminton Court) are preferred; online
              interviews are available via Google Meet.
            </li>
            {role.driveNote && (
              <li>
                All pre- and post-event documents must be maintained on Google
                Drive inside the <span className="font-medium">IEEE 2027 &gt; Events</span> folder.
              </li>
            )}
          </ul>
        </section>

        <div className="mt-14 rounded-2xl bg-ieee-dark p-8 text-center">
          <p className="text-white text-xl font-bold mb-2">Interested?</p>
          <p className="text-blue-100/80 mb-6 max-w-xl mx-auto">
            Select “{role.title}” in the application form. You can apply for
            more than one role—just be clear on your priorities during the
            interview.
          </p>
          <a
            href={APPLY_CONFIG.formUrl}
            target="_blank"
            rel="noreferrer"
            title="Opens the application form in a new tab"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-ieee-dark rounded-full text-lg font-bold shadow-lg hover:bg-blue-50 transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <span>Apply Now</span>
            <ExternalLink size={18} className="opacity-80" />
          </a>
          <p className="text-xs text-blue-200/75 mt-4">
            Deadline: {APPLY_CONFIG.deadline} · Questions?{" "}
            <a
              href={`mailto:${APPLY_CONFIG.contactEmail}`}
              className="underline hover:text-white"
            >
              {APPLY_CONFIG.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
