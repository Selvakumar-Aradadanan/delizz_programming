import { type MenuItem, type SpiceLevel, type Badge, type DietType } from "@/data/menu";

export function parseCSV(csvText: string): Record<string, string>[] {
  const lines: string[][] = [];
  let currentLine: string[] = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const nextChar = csvText[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          currentVal += '"';
          i++; // Skip next quote
        } else {
          inQuotes = false;
        }
      } else {
        currentVal += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        currentLine.push(currentVal.trim());
        currentVal = '';
      } else if (char === '\n' || char === '\r') {
        if (char === '\r' && nextChar === '\n') {
          i++; // Skip \n
        }
        currentLine.push(currentVal.trim());
        lines.push(currentLine);
        currentLine = [];
        currentVal = '';
      } else {
        currentVal += char;
      }
    }
  }
  if (currentLine.length > 0 || currentVal !== '') {
    currentLine.push(currentVal.trim());
    lines.push(currentLine);
  }

  if (lines.length === 0) return [];

  const headers = lines[0].map(h => h.replace(/^"|"$/g, '').trim());
  const data: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (row.length === 0 || (row.length === 1 && row[0] === '')) continue;
    
    const obj: Record<string, string> = {};
    for (let j = 0; j < headers.length; j++) {
      let val = row[j] || '';
      // Strip wrapping quotes if any
      val = val.replace(/^"|"$/g, '').trim();
      obj[headers[j]] = val;
    }
    data.push(obj);
  }

  return data;
}

export async function fetchSheetData(url: string | undefined): Promise<Record<string, string>[] | null> {
  if (!url) return null;
  try {
    const response = await fetch(url, {
      next: { revalidate: 300 }, // Cache sheet data for 5 minutes
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${response.statusText}`);
    }
    const csvText = await response.text();
    return parseCSV(csvText);
  } catch (error) {
    console.error("Error fetching Google Sheet data:", error);
    return null;
  }
}

export async function fetchMenuItems(): Promise<MenuItem[] | null> {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_MENU_URL;
  const data = await fetchSheetData(url);
  if (!data) return null;

  return data.map((row) => ({
    id: row.id || Math.random().toString(36).substring(2, 9),
    name: row.name || '',
    description: row.description || '',
    price: Number(row.price) || 0,
    category: row.category || '',
    image: row.image || '/images/dish-grilled-chicken.png',
    diet: (row.diet as DietType) || 'non-veg',
    spiceLevel: (Number(row.spiceLevel) as SpiceLevel) || 0,
    badges: row.badges ? row.badges.split(',').map(b => b.trim()).filter(Boolean) as Badge[] : [],
  }));
}

export interface GoogleSheetOffer {
  id: string;
  title: string;
  description: string;
  price?: number;
  originalPrice?: number;
  badge?: string;
  image: string;
  validUntil?: string;
}

export async function fetchOffers(): Promise<GoogleSheetOffer[] | null> {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_OFFERS_URL;
  const data = await fetchSheetData(url);
  if (!data) return null;

  return data.map((row) => ({
    id: row.id || Math.random().toString(36).substring(2, 9),
    title: row.title || '',
    description: row.description || '',
    price: row.price ? Number(row.price) : undefined,
    originalPrice: row.originalPrice ? Number(row.originalPrice) : undefined,
    badge: row.badge || undefined,
    image: row.image || '/images/dish-grilled-chicken.png',
    validUntil: row.validUntil || undefined,
  }));
}

export interface GoogleSheetGalleryImage {
  src: string;
  alt: string;
  category: string;
}

export async function fetchGalleryImages(): Promise<GoogleSheetGalleryImage[] | null> {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_GALLERY_URL;
  const data = await fetchSheetData(url);
  if (!data) return null;

  return data.map((row) => ({
    src: row.src || '',
    alt: row.alt || '',
    category: row.category || 'Food',
  }));
}

export async function fetchSettings(): Promise<Record<string, string> | null> {
  const url = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_SETTINGS_URL;
  const data = await fetchSheetData(url);
  if (!data) return null;

  const settings: Record<string, string> = {};
  data.forEach((row) => {
    if (row.key) {
      settings[row.key] = row.value || '';
    }
  });
  return settings;
}
