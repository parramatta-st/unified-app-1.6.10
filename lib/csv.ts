import Papa from 'papaparse';

export async function fetchCSV<T=any>(url?: string): Promise<T[]> {
  if (!url) return [];
  const res = await fetch(url);
  if (!res.ok) return [];
  const text = await res.text();
  const parsed = Papa.parse<T>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });
  const rows: any[] = Array.isArray(parsed.data) ? parsed.data : [];
  return rows.map((r:any) => {
    const out: any = {};
    for (const k of Object.keys(r)) out[k.trim()] = typeof r[k] === 'string' ? (r[k] as string).trim() : r[k];
    return out;
  });
}
