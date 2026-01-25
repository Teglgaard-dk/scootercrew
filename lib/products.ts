export interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  cores: number;
  ram: number;
  storage: number;
  traffic: number;
  popular?: boolean;
  category: "budget" | "performance";
}

// Budget VPS Plans - priser i danske øre (DKK cents)
export const BUDGET_PLANS: Product[] = [
  {
    id: "budget-01",
    name: "Budget 01",
    description: "2 Kerner, 8 GB RAM, 50 GB NVMe SSD, 10 TB Trafik, DDoS Beskyttelse",
    priceInCents: 2900, // 29 DKK
    cores: 2,
    ram: 8,
    storage: 50,
    traffic: 10,
    category: "budget",
  },
  {
    id: "budget-02",
    name: "Budget 02",
    description: "4 Kerner, 12 GB RAM, 100 GB NVMe SSD, 15 TB Trafik, DDoS Beskyttelse",
    priceInCents: 4900, // 49 DKK
    cores: 4,
    ram: 12,
    storage: 100,
    traffic: 15,
    category: "budget",
  },
  {
    id: "budget-03",
    name: "Budget 03",
    description: "4 Kerner, 16 GB RAM, 150 GB NVMe SSD, 20 TB Trafik, DDoS Beskyttelse",
    priceInCents: 6900, // 69 DKK
    cores: 4,
    ram: 16,
    storage: 150,
    traffic: 20,
    popular: true,
    category: "budget",
  },
  {
    id: "budget-04",
    name: "Budget 04",
    description: "6 Kerner, 24 GB RAM, 200 GB NVMe SSD, 25 TB Trafik, DDoS Beskyttelse",
    priceInCents: 9900, // 99 DKK
    cores: 6,
    ram: 24,
    storage: 200,
    traffic: 25,
    category: "budget",
  },
];

// Performance VPS Plans (AMD Ryzen)
export const PERFORMANCE_PLANS: Product[] = [
  {
    id: "ryzen-01",
    name: "Ryzen 01+",
    description: "2 Kerner, 6 GB RAM, 50 GB NVMe SSD, 15 TB Trafik, DDoS Beskyttelse",
    priceInCents: 5900, // 59 DKK
    cores: 2,
    ram: 6,
    storage: 50,
    traffic: 15,
    category: "performance",
  },
  {
    id: "ryzen-02",
    name: "Ryzen 02+",
    description: "2 Kerner, 8 GB RAM, 50 GB NVMe SSD, 20 TB Trafik, DDoS Beskyttelse",
    priceInCents: 7900, // 79 DKK
    cores: 2,
    ram: 8,
    storage: 50,
    traffic: 20,
    category: "performance",
  },
  {
    id: "ryzen-03",
    name: "Ryzen 03+",
    description: "3 Kerner, 12 GB RAM, 75 GB NVMe SSD, 25 TB Trafik, DDoS Beskyttelse",
    priceInCents: 9900, // 99 DKK
    cores: 3,
    ram: 12,
    storage: 75,
    traffic: 25,
    popular: true,
    category: "performance",
  },
  {
    id: "ryzen-04",
    name: "Ryzen 04+",
    description: "4 Kerner, 16 GB RAM, 120 GB NVMe SSD, 30 TB Trafik, DDoS Beskyttelse",
    priceInCents: 12900, // 129 DKK
    cores: 4,
    ram: 16,
    storage: 120,
    traffic: 30,
    category: "performance",
  },
  {
    id: "ryzen-05",
    name: "Ryzen 05+",
    description: "6 Kerner, 24 GB RAM, 160 GB NVMe SSD, 35 TB Trafik, DDoS Beskyttelse",
    priceInCents: 17900, // 179 DKK
    cores: 6,
    ram: 24,
    storage: 160,
    traffic: 35,
    category: "performance",
  },
];

// All products combined
export const PRODUCTS: Product[] = [...BUDGET_PLANS, ...PERFORMANCE_PLANS];
