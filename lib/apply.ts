export const applyRoles = [
  "Individual practicing or exploring keto and metabolic therapies",
  "Family member or caregiver",
  "Clinician / dietitian / coach",
  "Chef / meal provider",
  "Supporter",
] as const;

export const applyParticipation = [
  "Community events and dinners",
  "Peer and family support",
  "Somerville shared-chef meal collective",
  "Volunteering / helping organize",
  "Future community house interest",
] as const;

export type ApplyRole = (typeof applyRoles)[number];
export type ApplyParticipation = (typeof applyParticipation)[number];

export function mapCommunityApply(input: {
  role: ApplyRole;
  participation: ApplyParticipation[];
  reason: string;
}) {
  const wantsMeals = input.participation.includes("Somerville shared-chef meal collective");
  const wantsDinners = input.participation.includes("Community events and dinners");
  let interest: "Meals and community" | "Meals only" | "Community only" | "Chef or collaborator" = "Community only";
  if (input.role === "Chef / meal provider") interest = "Chef or collaborator";
  else if (wantsMeals && input.participation.length > 1) interest = "Meals and community";
  else if (wantsMeals) interest = "Meals only";

  return {
    meals: "Not sure" as const,
    dinners: wantsDinners ? ("Yes" as const) : ("Maybe" as const),
    interest,
    costSharing: "I'd like to learn more" as const,
    availability: `Role: ${input.role}`.slice(0, 180),
    reason: `${input.reason}\n\nRole: ${input.role}\nParticipation: ${input.participation.join(", ")}`.slice(0, 1000),
  };
}
