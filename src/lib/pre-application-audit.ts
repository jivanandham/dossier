import { z } from "zod";

/**
 * Pre-Application Readiness & Weakness Audit Schema.
 * Evaluates the candidate's Master Profile against a target job posting
 * BEFORE generating the tailored resume, cover letter, and email,
 * identifying rejection risks and concrete improvements to make the application unrejectable.
 */
export const preApplicationAuditSchema = z.object({
  analyzedAt: z.iso.datetime(),
  analyzedWith: z.string(),

  /** Overall readiness level before generating documents. */
  readinessLevel: z.enum(["STRONG", "MODERATE", "AT_RISK"]),

  /** Executive summary diagnosing the main rejection risks and how to make this application stand out. */
  executiveSummary: z.string(),

  /** Specific weaknesses or gaps in the profile relative to this posting that could trigger rejection. */
  weaknesses: z.array(
    z.object({
      area: z.string(),
      severity: z.enum(["HIGH", "MEDIUM", "LOW"]),
      whyItCouldReject: z.string(),
      howToFix: z.string(),
    }),
  ),

  /** Concrete upgrades for existing experience/project bullets in the profile before tailoring. */
  profileBulletUpgrades: z.array(
    z.object({
      currentFraming: z.string().optional(),
      weakness: z.string(),
      upgradedFraming: z.string(),
      tailoringInstruction: z.string(),
    }),
  ),

  /** High-value JD keywords absent or weak in the profile that should be woven in truthfully. */
  missingKeywords: z.array(z.string()),

  /** Pre-generation strategy for the cover letter and outreach email. */
  coverLetterAndEmailStrategy: z.object({
    objectionsToAddress: z.array(z.string()),
    keyProofPoints: z.array(z.string()),
    openingHookIdea: z.string(),
    emailPitchAdvice: z.string(),
  }),

  /** Immediate checklist of improvements to apply before creating the documents. */
  actionPlanBeforeCreating: z.array(z.string()),
});

export type PreApplicationAudit = z.infer<typeof preApplicationAuditSchema>;
