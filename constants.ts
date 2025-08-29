
export const SECTION_TITLE_MAP = {
  indications_and_usage: "Indications & Usage",
  purpose: "Purpose",
  mechanism_of_action: "Mechanism of Action",
  dosage_and_administration: "Dosage & Administration",
  warnings_and_precautions: "Warnings & Precautions",
  boxed_warning: "Boxed Warning",
  warnings: "Warnings",
  contraindications: "Contraindications",
  adverse_reactions: "Adverse Reactions",
  side_effects: "Side Effects",
  drug_interactions: "Drug Interactions",
  use_in_specific_populations: "Use in Specific Populations",
  pharmacokinetics: "Pharmacokinetics",
  storage_and_handling: "Storage & Handling",
  patient_counseling_information: "Patient Counseling Information",
} as const;

export type SectionKey = keyof typeof SECTION_TITLE_MAP;
