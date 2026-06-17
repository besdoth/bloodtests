// Canonical biomarker catalog. Used to seed the DB and to render the admin
// results-entry form. The Complete Blood Count section matches the user's
// sample lab report exactly (names, units, reference ranges); the remaining
// sections are a common wellness panel.

export type BiomarkerDef = {
  key: string;
  displayName: string;
  unit: string;
  category: string;
  refLow: number | null;
  refHigh: number | null;
};

export const BIOMARKERS: BiomarkerDef[] = [
  // ── Complete Blood Count (matches sample CBC report) ──
  { key: "wbc", displayName: "White Blood Cell (WBC)", unit: "K/mcL", category: "Complete Blood Count", refLow: 4.8, refHigh: 10.8 },
  { key: "rbc", displayName: "Red Blood Cell (RBC)", unit: "M/mcL", category: "Complete Blood Count", refLow: 4.7, refHigh: 6.1 },
  { key: "hemoglobin", displayName: "Hemoglobin (Hgb)", unit: "g/dL", category: "Complete Blood Count", refLow: 14.0, refHigh: 18.0 },
  { key: "hematocrit", displayName: "Hematocrit (HCT)", unit: "%", category: "Complete Blood Count", refLow: 42, refHigh: 52 },
  { key: "mcv", displayName: "Mean Cell Volume (MCV)", unit: "fL", category: "Complete Blood Count", refLow: 80, refHigh: 100 },
  { key: "mch", displayName: "Mean Cell Hemoglobin (MCH)", unit: "pg", category: "Complete Blood Count", refLow: 27.0, refHigh: 32.0 },
  { key: "mchc", displayName: "Mean Cell Hb Conc (MCHC)", unit: "g/dL", category: "Complete Blood Count", refLow: 32.0, refHigh: 36.0 },
  { key: "rdw", displayName: "Red Cell Dist Width (RDW)", unit: "%", category: "Complete Blood Count", refLow: 11.5, refHigh: 14.5 },
  { key: "platelets", displayName: "Platelet Count", unit: "K/mcL", category: "Complete Blood Count", refLow: 150, refHigh: 450 },
  { key: "mpv", displayName: "Mean Platelet Volume (MPV)", unit: "fL", category: "Complete Blood Count", refLow: 7.5, refHigh: 11.0 },

  // ── WBC Differential (%) ──
  { key: "neutrophil_pct", displayName: "Neutrophil %", unit: "%", category: "WBC Differential %", refLow: 33, refHigh: 73 },
  { key: "lymphocyte_pct", displayName: "Lymphocyte %", unit: "%", category: "WBC Differential %", refLow: 13, refHigh: 52 },
  { key: "monocyte_pct", displayName: "Monocyte %", unit: "%", category: "WBC Differential %", refLow: 0, refHigh: 10 },
  { key: "eosinophil_pct", displayName: "Eosinophil %", unit: "%", category: "WBC Differential %", refLow: 0, refHigh: 5 },
  { key: "basophil_pct", displayName: "Basophil %", unit: "%", category: "WBC Differential %", refLow: 0, refHigh: 2 },

  // ── WBC Differential (Absolute) ──
  { key: "neutrophil_abs", displayName: "Neutrophil, Absolute", unit: "K/mcL", category: "WBC Differential (Absolute)", refLow: 1.8, refHigh: 7.8 },
  { key: "lymphocyte_abs", displayName: "Lymphocyte, Absolute", unit: "K/mcL", category: "WBC Differential (Absolute)", refLow: 1.0, refHigh: 4.8 },
  { key: "monocyte_abs", displayName: "Monocyte, Absolute", unit: "K/mcL", category: "WBC Differential (Absolute)", refLow: 0, refHigh: 0.8 },
  { key: "eosinophil_abs", displayName: "Eosinophil, Absolute", unit: "K/mcL", category: "WBC Differential (Absolute)", refLow: 0, refHigh: 0.45 },
  { key: "basophil_abs", displayName: "Basophil, Absolute", unit: "K/mcL", category: "WBC Differential (Absolute)", refLow: 0, refHigh: 0.2 },

  // ── Metabolic ──
  { key: "glucose", displayName: "Glucose (fasting)", unit: "mg/dL", category: "Metabolic", refLow: 70, refHigh: 99 },
  { key: "hba1c", displayName: "HbA1c", unit: "%", category: "Metabolic", refLow: 4.0, refHigh: 5.6 },
  { key: "insulin", displayName: "Insulin (fasting)", unit: "µIU/mL", category: "Metabolic", refLow: 2, refHigh: 20 },

  // ── Lipids ──
  { key: "cholesterol_total", displayName: "Total Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 125, refHigh: 200 },
  { key: "hdl", displayName: "HDL Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 40, refHigh: 90 },
  { key: "ldl", displayName: "LDL Cholesterol", unit: "mg/dL", category: "Lipids", refLow: 0, refHigh: 100 },
  { key: "triglycerides", displayName: "Triglycerides", unit: "mg/dL", category: "Lipids", refLow: 0, refHigh: 150 },

  // ── Inflammation ──
  { key: "crp", displayName: "hs-CRP", unit: "mg/L", category: "Inflammation", refLow: 0, refHigh: 3 },

  // ── Liver ──
  { key: "alt", displayName: "ALT", unit: "U/L", category: "Liver", refLow: 7, refHigh: 56 },
  { key: "ast", displayName: "AST", unit: "U/L", category: "Liver", refLow: 10, refHigh: 40 },
  { key: "alp", displayName: "Alkaline Phosphatase", unit: "U/L", category: "Liver", refLow: 44, refHigh: 147 },
  { key: "albumin", displayName: "Albumin", unit: "g/dL", category: "Liver", refLow: 3.5, refHigh: 5.0 },

  // ── Kidney ──
  { key: "creatinine", displayName: "Creatinine", unit: "mg/dL", category: "Kidney", refLow: 0.6, refHigh: 1.1 },

  // ── Thyroid ──
  { key: "tsh", displayName: "TSH", unit: "mIU/L", category: "Thyroid", refLow: 0.4, refHigh: 4.0 },

  // ── Vitamins ──
  { key: "vitamin_d", displayName: "Vitamin D (25-OH)", unit: "ng/mL", category: "Vitamins", refLow: 30, refHigh: 100 },
];

export const CATEGORY_ORDER = [
  "Complete Blood Count",
  "WBC Differential %",
  "WBC Differential (Absolute)",
  "Metabolic",
  "Lipids",
  "Inflammation",
  "Liver",
  "Kidney",
  "Thyroid",
  "Vitamins",
];
