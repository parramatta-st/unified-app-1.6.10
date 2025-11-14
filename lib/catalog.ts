export type CatalogItem = {
  id:number; subject:string; topic:string; year:string;
  type?:string; name?:string; item_type?:string;
  path?:string; page_count?:number; file_bytes?:number; active?:number;
};

export type CatalogGroup = { year:string; subject:string; topic:string; items: CatalogItem[] };

export function groupCatalog(items: CatalogItem[]): CatalogGroup[] {
  const groups = new Map<string, CatalogGroup>();
  const norm = (i:CatalogItem) => ({
    ...i,
    type: i.type || i.item_type || 'Lesson',
    name: i.name || (i.type || i.item_type || 'Lesson')
  });
  for (const raw of items) {
    const i = norm(raw);
    const key = `${i.year}||${i.subject}||${i.topic}`;
    if (!groups.has(key)) groups.set(key, { year: i.year, subject: i.subject, topic: i.topic, items: [] });
    groups.get(key)!.items.push(i);
  }
  const order = { Lesson:1, Revision:2, Homework:3, Assessment:4 };
  const arr = Array.from(groups.values());
  for (const g of arr) {
    g.items.sort((a,b) => {
      const oa = order[(a.type||'Lesson') as keyof typeof order] || 99;
      const ob = order[(b.type||'Lesson') as keyof typeof order] || 99;
      if (oa !== ob) return oa - ob;
      return (a.name||'').localeCompare(b.name||'');
    });
  }
  arr.sort((a,b)=> (a.year||'').localeCompare(b.year||'') || (a.subject||'').localeCompare(b.subject||'') || (a.topic||'').localeCompare(b.topic||''));
  return arr;
}
