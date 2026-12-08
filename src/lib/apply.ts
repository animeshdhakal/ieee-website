export type RoleCategory = "Officer" | "Coordinator" | "Lead" | "Subcommittee";

export interface ApplyRole {
  slug: string;
  title: string;
  category: RoleCategory;
  shortDescription: string;
  overview: string[];
  responsibilities: string[];
  eligibility: string[];
  driveNote?: boolean;
}

export const APPLY_CONFIG = {
  tenure: "2027",
  headline: "Call for 2027 Committee Members",
  intro:
    "The IEEE Student Branch IOE - Pulchowk invites all IEEE Student Members at Pulchowk Campus to apply for Committee/Subcommittee Member and Officer positions for the year 2027.",
  formUrl: "https://forms.gle/oxJAV63ND15AFGRd9",
  deadline: "26th December",
  contactEmail: "ieeestb@pcampus.edu.np",
  generalEligibility: [
    "Be an active IEEE Student Member at Pulchowk Campus.",
    "Not be in the final semester of their Bachelor’s program.",
    "Be committed to dedicating their time and effort as per the role's requirements and agree to be bound to the 2-month probation period post selection.",
  ],
  screeningCriteria: [
    "Relevant skills for the role.",
    "Commitment to voluntary work.",
    "Leadership qualities and spirit.",
    "Familiarity and involvement with IEEE Student Branch Pulchowk.",
  ],
  interviewFormats: [
    {
      mode: "Offline Interviews",
      badge: "Preferred Format",
      detail:
        "Held at the IEEE Pulchowk Office (Behind the Dean’s Office, beside the Badminton Court).",
    },
    {
      mode: "Online Interviews",
      badge: "Remote Option",
      detail: "Conducted via Google Meet.",
    },
  ],
  committeeNote:
    "All Committee and Subcommittee members are expected to actively contribute to responsibilities that require collaborative teamwork. As part of the voluntary working body, you may be assigned tasks or roles that are not explicitly listed or permanently defined. All subcommittee and committee members are required to attend the General Meetings (meetings held with all IEEE Affinity Groups, Societies, and Student Branches), while Committee members must attend the Committee Meetings (meetings held specifically within the Student Branch). Misbehavior, significant absenteeism, or unavailability may lead to removal from the committee or subcommittee, if decided by a majority vote of the committee.",
  volunteerNotes: [
    "You don’t necessarily have to opt for a single role, but you need to be clear on your priorities at the interview.",
    "Apply only for the roles on which you are confident that you will be able to commit and work.",
    "If no applicants meet the eligibility criteria for a post, all applicants will be considered eligible for it, with priority given to those whose application is more relevant to fulfilling the criteria.",
    "All roletakers will be expected to encourage other IEEE volunteers to participate in club activities by forming sub-committees under their leadership.",
    "The committee may call for Event Coordinators and Sub-Coordinators whenever necessary, who will serve as adjunct committee members for the duration of the event—giving members who cannot commit an entire year ample opportunities to get involved.",
  ],
} as const;

export const APPLY_ROLES: ApplyRole[] = [
  {
    slug: "chair",
    title: "Chair",
    category: "Officer",
    shortDescription:
      "Leads the IEEE Pulchowk Student Branch, coordinates the committee, and serves as the primary representative to IEEE bodies, campus leadership, and partners.",
    overview: [
      "The Chair leads the IEEE Pulchowk Student Branch, creating an environment of support, collaboration, and coordination among committee members and IEEE student members.",
      "This role involves building and maintaining positive relationships with IEEE Bodies (such as other national & international Student Branches, Subsections, Sections, and Regions), College Administration, Student Union, Clubs, Sponsors, Prospective Collaborators, and other key stakeholders.",
      "As the primary representative of the IEEE Pulchowk Student Branch, the Chair holds overall responsibility for ensuring the branch operates effectively and adheres to IEEE guidelines and expectations.",
    ],
    responsibilities: [
      "Lead the student branch and foster support, collaboration, and coordination across the committee and student members.",
      "Build and maintain relationships with national and international IEEE bodies, College Administration, Student Union, clubs, sponsors, and collaborators.",
      "Represent IEEE Pulchowk Student Branch and ensure operations adhere to IEEE guidelines and expectations.",
      "Ensure every pre- and post-event document is maintained on Google Drive within the IEEE 2027 > Events folder.",
    ],
    eligibility: [
      "3rd Year student at Pulchowk Campus.",
      "Previous experience as a CORE member of the IEEE Pulchowk Committee.",
      "Proven leadership experience.",
      "Ability to use IEEE Tools and Organizational Unit resources.",
    ],
    driveNote: true,
  },
  {
    slug: "vice-chair",
    title: "Vice Chair",
    category: "Officer",
    shortDescription:
      "Serves as deputy to the Chair, oversees office management, membership development, HR, and volunteer coordination, and explores global opportunities.",
    overview: [
      "The Vice Chair serves as the deputy to the Chair, taking charge in the Chair’s absence and ensuring the smooth operation of the Student Branch.",
      "Their responsibilities include overseeing office management, membership development, human resources, and volunteer coordination.",
      "Additionally, the Vice Chair plays a key role in exploring global opportunities for the branch, fostering collaborations with other IEEE Student Branches, and representing the Student Branch in external matters when the Chair is unavailable.",
    ],
    responsibilities: [
      "Serve as deputy to the Chair and step in to lead operations in the Chair’s absence.",
      "Oversee office management, membership development, human resources, and volunteer coordination.",
      "Explore global opportunities and foster collaborations with other IEEE Student Branches.",
      "Represent the Student Branch in external matters when the Chair is unavailable.",
      "Ensure every pre- and post-event document is maintained on Google Drive within the IEEE 2027 > Events folder.",
    ],
    eligibility: [
      "3rd Year student at Pulchowk Campus.",
      "Previous experience as a member of the IEEE Pulchowk Committee.",
      "Proven leadership experience.",
      "Ability to use IEEE Tools and Organizational Unit resources.",
    ],
    driveNote: true,
  },
  {
    slug: "secretary",
    title: "Secretary",
    category: "Officer",
    shortDescription:
      "Manages meeting schedules, minutes, documentation, official communication, and IEEE vTools reporting alongside the Treasurer and Activity Coordinator.",
    overview: [
      "The Secretary is responsible for managing the meeting schedules, preparing detailed minutes, and organizing the documentation of the IEEE Student Branch. This role includes handling official communication, ensuring that all stakeholders are updated on branch activities, and overseeing annual and event reporting in collaboration with other committee members.",
      "Additionally, the Secretary must coordinate with the Treasurer and Activity Coordinator to prepare the Student Branch reporting on vTools as per IEEE requirements.",
    ],
    responsibilities: [
      "Manage meeting schedules, prepare detailed minutes, and organize branch documentation.",
      "Handle official communication and keep stakeholders updated on branch activities.",
      "Oversee annual and event reporting in collaboration with committee members.",
      "Coordinate with the Treasurer and Activity Coordinator to submit Student Branch reports on IEEE vTools.",
      "Ensure every pre- and post-event document is maintained on Google Drive within the IEEE 2027 > Events folder.",
    ],
    eligibility: [
      "2nd/3rd Year student at Pulchowk Campus.",
      "Previous experience as an IEEE Pulchowk Committee Member.",
      "Strong communication and organizational skills.",
      "Ability to use IEEE Tools and Organizational Unit resources.",
    ],
    driveNote: true,
  },
  {
    slug: "activity-coordinator",
    title: "Activity Coordinator",
    category: "Coordinator",
    shortDescription:
      "Plans, executes, and documents branch events throughout the year—handling logistics, volunteers, and comprehensive program reports for vTools.",
    overview: [
      "The Activity Coordinator plays a key role in the planning, execution, and documentation of events throughout the year. They are responsible for managing event logistics, including organizing materials, coordinating volunteers, and assigning responsibilities to committee members.",
      "Additionally, the Activity Coordinator ensures event success by preparing a comprehensive program report that includes logistical details and outcomes, submitted to the Secretary for vTools reporting along with the Treasurer’s financial report.",
    ],
    responsibilities: [
      "Plan, execute, and document Student Branch events throughout the 2027 tenure.",
      "Manage event logistics, organize materials, coordinate volunteers, and assign responsibilities.",
      "Lead the Activity Volunteers subcommittee.",
      "Prepare comprehensive program reports (logistics and outcomes) for the Secretary’s vTools reporting.",
      "Ensure every pre- and post-event document is maintained on Google Drive within the IEEE 2027 > Events folder.",
    ],
    eligibility: [
      "2nd/3rd Year student at Pulchowk Campus.",
      "Proven experience in event planning, management, and documentation.",
      "Strong skills in communication and human resource management.",
      "Ability to prepare standard event reports for Global reporting.",
    ],
    driveNote: true,
  },
  {
    slug: "treasurer",
    title: "Treasurer",
    category: "Officer",
    shortDescription:
      "Oversees branch finances, budgeting, transaction records, Annual/Event Financial Reports for vTools and IEEE Nepal Section, and Membership Dollar Assistance.",
    overview: [
      "The Treasurer manages and oversees all financial activities of the IEEE Pulchowk Student Branch, ensuring proper utilization and budgeting of club funds. They are responsible for maintaining accurate records of transactions and preparing Annual and Event Financial Reports, which must be submitted to the Secretary and Chair after each event for vTools reporting. The annual reports must be submitted to the IEEE Nepal Section as well.",
      "Additionally, the Treasurer handles Membership Dollar Assistance and serves as the official Dollar Card Holder of the committee, ensuring efficient financial coordination for the branch’s international activities.",
    ],
    responsibilities: [
      "Manage and oversee all financial activities, ensuring proper fund utilization and budgeting.",
      "Maintain accurate transaction records and prepare Event and Annual Financial Reports.",
      "Submit financial reports to the Secretary and Chair after each event for vTools reporting, and annual reports to the IEEE Nepal Section.",
      "Handle Membership Dollar Assistance and serve as the official Dollar Card Holder for international branch activities.",
    ],
    eligibility: [
      "2nd/3rd Year student at Pulchowk Campus.",
      "Proven experience in handling and documenting financial affairs.",
      "Strong organizational and record-keeping skills.",
    ],
  },
  {
    slug: "webmaster",
    title: "Webmaster (and Technical Lead)",
    category: "Officer",
    shortDescription:
      "Designs, maintains, and updates the IEEE Pulchowk website, manages IEEE web hosting, and supports the branch's digital and event technology.",
    overview: [
      "The Webmaster is responsible for designing, maintaining, and updating the IEEE Pulchowk Student Branch website with details of all events and activities. They manage web hosting services provided by IEEE and ensure the website remains functional and up to date.",
      "In addition to website management, the Webmaster handles other technical tasks within the committee, supporting the branch’s digital infrastructure and event technology requirements.",
    ],
    responsibilities: [
      "Design, maintain, and update the IEEE Pulchowk Student Branch website with events, blogs, and activities.",
      "Manage IEEE-provided web hosting services and keep the site functional and current.",
      "Lead technical tasks within the committee, supporting digital infrastructure and event technology needs.",
    ],
    eligibility: [
      "1st/2nd/3rd Year student at Pulchowk Campus.",
      "Demonstrated expertise in website design and management.",
      "Interest in managing technical aspects of events and web hosting.",
    ],
  },
  {
    slug: "vice-secretary",
    title: "Vice Secretary",
    category: "Officer",
    shortDescription:
      "Deputizes for the Secretary on communication, mailing, and reporting, while coordinating with departments, class representatives, and volunteers.",
    overview: [
      "The Vice Secretary serves as a deputy to the Secretary, stepping in to manage responsibilities in their absence. This includes facilitating internal and external communication, assisting with mailing tasks, report preparation, and representing the committee as required.",
      "Additionally, the Vice Secretary supports coordination with the Department and class representatives and assists with human resource management and volunteer organization to ensure smooth operations within the committee.",
    ],
    responsibilities: [
      "Step in for the Secretary in their absence and assist with mailing tasks and report preparation.",
      "Facilitate internal and external communication and represent the committee when required.",
      "Coordinate with Departments and class representatives across Pulchowk Campus.",
      "Assist with human resource management and volunteer organization.",
    ],
    eligibility: [
      "1st/2nd Year student at Pulchowk Campus.",
      "Strong spoken and written communication skills.",
      "Willingness to take on additional responsibilities and assist in various administrative tasks.",
    ],
  },
  {
    slug: "external-relations-coordinator",
    title: "External Relations Coordinator",
    category: "Coordinator",
    shortDescription:
      "Builds external partnerships with sponsors, clubs, and student branches, prepares proposals, and explores international funding and recognition.",
    overview: [
      "The External Relations Coordinator is responsible for managing interactions with external entities, including other student branches, sponsors, clubs, and collaborative organizations. This role involves conveying messages, fostering partnerships, maintaining external relations, and ensuring effective communication and collaboration.",
      "Additional responsibilities include drafting and preparing proposals, official emails, and representing the Pulchowk Student Branch in various forums, as well as exploring international opportunities including potential funding sources and global recognition programs.",
    ],
    responsibilities: [
      "Manage relationships with other student branches, sponsors, clubs, and collaborating organizations.",
      "Draft proposals and official outreach emails, and represent IEEE Pulchowk Student Branch in external forums.",
      "Lead the External Relations subcommittee.",
      "Explore international opportunities, potential funding sources, and global recognition programs.",
    ],
    eligibility: [
      "Preferably a 2nd year student at Pulchowk Campus.",
      "Strong communication and organizational skills are essential.",
    ],
  },
  {
    slug: "media-coordinator",
    title: "Media Coordinator",
    category: "Coordinator",
    shortDescription:
      "Manages social media content across Facebook, Instagram, and LinkedIn, leads the Media subcommittee, and organizes branch media assets.",
    overview: [
      "The Media Coordinator is responsible for managing all social media content and its posting on platforms (Facebook, Instagram, LinkedIn) for the IEEE Pulchowk Student Branch. Their primary duties include creating engaging content, responding to inquiries, and ensuring a professional and active online presence.",
      "Additionally, they will lead the media subcommittee and oversee the organization of media assets, including photos, videos, and designs, ensuring they are stored and categorized in designated folders for easy access.",
    ],
    responsibilities: [
      "Manage social media content and regular posting on Facebook, Instagram, and LinkedIn.",
      "Create engaging posts, respond to audience inquiries, and maintain a professional online presence.",
      "Lead and coordinate the Media subcommittee.",
      "Organize and categorize photos, videos, and media assets in designated shared folders.",
    ],
    eligibility: [
      "1st/2nd Year student at Pulchowk Campus.",
      "Demonstrated interest and experience in creating social media content (photos, videos, captions, and designs).",
    ],
  },
  {
    slug: "graphics-lead",
    title: "Graphics Lead",
    category: "Lead",
    shortDescription:
      "Creates visual identity materials—posters, flyers, banners, and social graphics—and leads the Graphics Subcommittee for timely delivery.",
    overview: [
      "The Graphics Lead is responsible for preparing all visual content for the IEEE Pulchowk Student Branch, including social media flyers, flex banners, posters, and other promotional materials. They will be expected to come up with creative and innovative designs for event promotions, outreach, and various club activities.",
      "The Graphics Design Lead will lead the Graphics Subcommittee, overseeing its members and ensuring the timely creation and delivery of all club visuals.",
    ],
    responsibilities: [
      "Design social media flyers, flex banners, posters, and promotional materials for branch events and outreach.",
      "Bring creative and innovative visual direction to IEEE Pulchowk activities.",
      "Lead and mentor the Graphics Subcommittee, ensuring timely creation and delivery of all visuals.",
    ],
    eligibility: [
      "Demonstrated expertise in design tools (e.g., Adobe Photoshop, Illustrator, Canva, Figma).",
      "Proven experience in designing posters, flyers, and banners.",
    ],
  },
  {
    slug: "media-subcommittee",
    title: "Subcommittee of Media Team",
    category: "Subcommittee",
    shortDescription:
      "Supports social media storytelling, photography, videography, captions, and event coverage alongside the Media Coordinator.",
    overview: [
      "Members of the Media Subcommittee work closely under the Media Coordinator to capture, craft, and publish engaging content across the branch's social channels (Facebook, Instagram, and LinkedIn).",
      "As part of the voluntary working body, subcommittee members actively contribute to collaborative teamwork, attend General Meetings, and support event coverage and media archiving throughout the year.",
    ],
    responsibilities: [
      "Assist in creating social media content including photos, short-form videos, reels, and captions.",
      "Cover IEEE Pulchowk events and help organize media assets in designated folders.",
      "Collaborate with other teams and attend all General Meetings.",
    ],
    eligibility: [
      "Active IEEE Student Member at Pulchowk Campus.",
      "Not in the final semester of your Bachelor’s program.",
      "Interest in photography, videography, content writing, or social media management.",
    ],
  },
  {
    slug: "graphics-subcommittee",
    title: "Subcommittee of Graphics Team",
    category: "Subcommittee",
    shortDescription:
      "Designs event posters, social media creatives, certificates, and promotional visuals under the guidance of the Graphics Lead.",
    overview: [
      "Members of the Graphics Subcommittee collaborate with the Graphics Lead to produce visual assets for workshops, competitions, seminars, and outreach campaigns.",
      "Subcommittee members actively contribute to collaborative branch initiatives, attend General Meetings, and ensure consistent, high-quality visuals for IEEE Pulchowk.",
    ],
    responsibilities: [
      "Create social media flyers, posters, banners, and event visuals as assigned by the Graphics Lead.",
      "Maintain visual consistency with IEEE Pulchowk branding guidelines.",
      "Collaborate across teams and attend all General Meetings.",
    ],
    eligibility: [
      "Active IEEE Student Member at Pulchowk Campus.",
      "Not in the final semester of your Bachelor’s program.",
      "Familiarity with design tools such as Canva, Figma, Adobe Photoshop, or Illustrator.",
    ],
  },
  {
    slug: "activity-subcommittee",
    title: "Subcommittee of Activity Volunteers",
    category: "Subcommittee",
    shortDescription:
      "Helps plan and run events on the ground—handling venue setup, logistics, participant coordination, and day-of operations.",
    overview: [
      "Members of the Activity Volunteers Subcommittee work with the Activity Coordinator to bring IEEE Pulchowk workshops, hackathons, seminars, and meetups to life.",
      "Subcommittee members support event logistics, on-site execution, and collaborative branch initiatives while attending General Meetings throughout the tenure.",
    ],
    responsibilities: [
      "Assist the Activity Coordinator with event logistics, materials, and venue setup.",
      "Coordinate on-site operations and support participants during branch events.",
      "Contribute to collaborative teamwork across committees and attend all General Meetings.",
    ],
    eligibility: [
      "Active IEEE Student Member at Pulchowk Campus.",
      "Not in the final semester of your Bachelor’s program.",
      "Enthusiasm for event organization, teamwork, and on-ground volunteer coordination.",
    ],
  },
  {
    slug: "external-relations-subcommittee",
    title: "Subcommittee of External Relations",
    category: "Subcommittee",
    shortDescription:
      "Supports sponsorship outreach, partner communications, proposal drafting, and collaborations with external clubs and organizations.",
    overview: [
      "Members of the External Relations Subcommittee assist the External Relations Coordinator in building and sustaining partnerships with sponsors, tech companies, clubs, and other IEEE Student Branches.",
      "Subcommittee members contribute to outreach, proposals, and collaborative branch activities while attending General Meetings throughout the tenure.",
    ],
    responsibilities: [
      "Assist in drafting outreach emails, sponsorship proposals, and collaboration briefs.",
      "Support communication with partner clubs, sponsors, speakers, and other IEEE Student Branches.",
      "Collaborate with other teams as needed and attend all General Meetings.",
    ],
    eligibility: [
      "Active IEEE Student Member at Pulchowk Campus.",
      "Not in the final semester of your Bachelor’s program.",
      "Strong communication skills and interest in outreach, partnerships, and representation.",
    ],
  },
];

export function getApplyRoleBySlug(slug: string): ApplyRole | undefined {
  return APPLY_ROLES.find((role) => role.slug === slug);
}
