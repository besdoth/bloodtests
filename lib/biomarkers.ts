// Canonical biomarker catalog. Used to seed the DB and to render the admin
// results-entry form. Reference ranges are typical adult values in US units.

export type BiomarkerDef = {
  key: string;
  displayName: string;
  unit: string;
  category: string;
  refLow: number | null;
  refHigh: number | null;
};

export const BIOMARKERS: BiomarkerDef[] = [
  // Metabolic
  { key: "glucose", displayName: "Glucose (fasting)", unit: "mg/dL", category: "Metabolic", refLow: 70, refHigh: 99 },
  { key: "hba1c", displayName: "HbA1c", unit: "%", category: "Metabolic", refLow: 4.0, refHigh: 5.6 },
  { key: "insulin", displayName: "Insulin (fasting)", unit: "µIU/mL", category: "Metabolic", refLow: 2, refHigh: 20 },

  // Lipids
  { key: "cholesterol_total", displayName: "Total Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 125, refHigh: 200 },
  { key: "hdl", displayName: "HDL Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 40, refHigh: 90 },
  { key: "ldl", displayName: "LDL Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 0, refHigh: 100 },
  { key: "triglycerides", displayName: "Triglycerides", unit: "mg/dL", category: "Lipids", refLow: 0, refHigh: 150 },

  // Inflammation
  { key: "crp", displayName: "hs-CRP", unit: "mg/L", category: "Inflammation", refLow: 0, refHigh: 3 },

  // Complete blood count
  { key: "wbc", displayName: "White Blood Cell Count", unit: "10³/µL", category: "Blood Count", refLow: 4.0, refHigh: 11.0 },
  { key: "hemoglobin", displayName: "Hemoglobin", unit: "g/dL", category: "Blood Count", refLow: 12.0, refHigh: 16.0 },
  { key: "mcv", displayName: "Mean Cell Volume", unit: "fL", category: "Blood Count", refLow: 80, refHigh: 100 },
  { key: "rdw", displayName: "Red Cell Distribution Width", unit: "%", category: "Blood Count", refLow: 11.5, refHigh: 14.5 },
  { key: "lymphocyte_pct", displayName: "Lymphocyte %", unit: "%", category: "Blood Count", refLow: 20, refHigh: 40 },

  // Liver
  { key: "alt", displayName: "ALT", unit: "U/L", category: "Liver", refLow: 7, refHigh: 56 },
  { key: "ast", displayName: "AST", unit: "U/L", category: "Liver", refLow: 10, refHigh: 40 },
  { key: "alp", displayName: "Alkaline Phosphatase", unit: "U/L", category: "Liver", refLow: 44, refHigh: 147 },
  { key: "albumin", displayName: "Albumin", unit: "g/dL", category: "Liver", refLow: 3.5, refHigh: 5.0 },

  // Kidney
  { key: "creatinine", displayName: "Creatinine", unit: "mg/dL", category: "Kidney", refLow: 0.6, refHigh: 1.1 },

  // Thyroid
  { key: "tsh", displayName: "TSH", unit: "mIU/L", category: "Thyroid", refLow: 0.4, refHigh: 4.0 },

  // Vitamins
  { key: "vitamin_d", displayName: "Vitamin D (25-OH)", unit: "ng/mL", category: "Vitamins", refLow: 30, refHigh: 100 },
];

export const CATEGORY_ORDER = [
  "Metabolic",
  "Lipids",
  "Inflammation",
  "Blood Count",
  "Liver",
  "Kidney",
  "Thyroid",
  "Vitamins",
];
