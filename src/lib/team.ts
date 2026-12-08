import { TEAM_DATA, TeamData } from "@/constants";
import { slugify } from "@/lib/form-fields";
import type { TeamMember } from "@/types";

export type { TeamData };

export interface TeamMemberRecord {
  id: string;
  year: string;
  section: "officers" | "seniorExecs" | "committee";
  committeeTitle?: string;
  name: string;
  role: string;
  imageUrl?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  imagePosition?: string;
  imageScale?: number;
  imageOffset?: number;
}

export async function getTeamData(): Promise<Record<string, TeamData>> {
  return TEAM_DATA;
}

function toRecord(
  m: TeamMember,
  year: string,
  section: TeamMemberRecord["section"],
  committeeTitle?: string
): TeamMemberRecord {
  return {
    id: m.id,
    year,
    section,
    ...(committeeTitle ? { committeeTitle } : {}),
    name: m.name,
    role: m.role,
    imageUrl: m.imageUrl,
    linkedin: m.linkedin,
    github: m.github,
    instagram: m.instagram,
    imagePosition: m.imagePosition,
    imageScale: m.imageScale,
    imageOffset: m.imageOffset,
  };
}

export async function getAllTeamMembers(): Promise<TeamMemberRecord[]> {
  const members: TeamMemberRecord[] = [];
  for (const [year, data] of Object.entries(TEAM_DATA)) {
    for (const m of data.officers) members.push(toRecord(m, year, "officers"));
    for (const m of data.seniorExecs) members.push(toRecord(m, year, "seniorExecs"));
    for (const c of data.committees) {
      for (const m of c.members) members.push(toRecord(m, year, "committee", c.title));
    }
  }
  return members;
}

export async function getTeamMemberHistory(slug: string): Promise<TeamMemberRecord[]> {
  const all = await getAllTeamMembers();
  return all.filter((m) => slugify(m.name) === slug);
}
