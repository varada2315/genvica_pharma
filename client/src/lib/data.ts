export interface Brand {
  id: string;
  name: string;
  description: string;
  logoColor: string;
}

export interface Product {
  id: string;
  brandId: string;
  name: string;
  dosage: string;
  category: "Tablet" | "Syrup" | "Injection" | "Capsule" | "Cream";
}

export const brands: Brand[] = [
  {
    id: "genvica-care",
    name: "Genvica Care",
    description: "Everyday wellness and primary care solutions for the whole family.",
    logoColor: "bg-blue-600"
  },
  {
    id: "genvica-cardio",
    name: "Genvica Cardio",
    description: "Advanced cardiovascular medicines trusted by specialists worldwide.",
    logoColor: "bg-red-600"
  },
  {
    id: "genvica-derm",
    name: "Genvica Derm",
    description: "Clinical-grade dermatology treatments for healthy, resilient skin.",
    logoColor: "bg-teal-500"
  },
  {
    id: "genvica-neuro",
    name: "Genvica Neuro",
    description: "Pioneering neurological therapies for complex conditions.",
    logoColor: "bg-purple-600"
  },
  {
    id: "genvica-respira",
    name: "Genvica Respira",
    description: "Respiratory solutions helping the world breathe easier.",
    logoColor: "bg-sky-500"
  },
  {
    id: "genvica-pediatric",
    name: "Genvica Kids",
    description: "Gentle, effective formulations specifically designed for children.",
    logoColor: "bg-orange-400"
  }
];

export const products: Product[] = [
  // Care
  { id: "gc-1", brandId: "genvica-care", name: "Paracetol Extra", dosage: "500mg", category: "Tablet" },
  { id: "gc-2", brandId: "genvica-care", name: "Ibuprofin Max", dosage: "400mg", category: "Capsule" },
  { id: "gc-3", brandId: "genvica-care", name: "CoughRelief", dosage: "100ml", category: "Syrup" },
  // Cardio
  { id: "ca-1", brandId: "genvica-cardio", name: "Atorvas Stat", dosage: "10mg", category: "Tablet" },
  { id: "ca-2", brandId: "genvica-cardio", name: "Amlodipin Plus", dosage: "5mg", category: "Tablet" },
  // Derm
  { id: "de-1", brandId: "genvica-derm", name: "CortiSoft", dosage: "1% w/w", category: "Cream" },
  { id: "de-2", brandId: "genvica-derm", name: "AcneClear Gel", dosage: "20g", category: "Cream" },
  // Neuro
  { id: "ne-1", brandId: "genvica-neuro", name: "NeuroCalm", dosage: "50mg", category: "Tablet" },
  { id: "ne-2", brandId: "genvica-neuro", name: "MigraineX", dosage: "100mg", category: "Injection" },
  // Respira
  { id: "re-1", brandId: "genvica-respira", name: "BronchoDilate", dosage: "200 puffs", category: "Syrup" }, // Inhaler technically, sticking to categories
  { id: "re-2", brandId: "genvica-respira", name: "AllergyFree", dosage: "10mg", category: "Tablet" },
  // Kids
  { id: "ki-1", brandId: "genvica-pediatric", name: "SweetFevers", dosage: "120mg/5ml", category: "Syrup" },
  { id: "ki-2", brandId: "genvica-pediatric", name: "TummyEase", dosage: "Drops", category: "Syrup" },
];
