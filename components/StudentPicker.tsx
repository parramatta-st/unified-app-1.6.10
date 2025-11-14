import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchCSV } from '../lib/csv';
import type { PronounSet } from '../lib/tokens';

type StudentRow = Record<string, string|undefined>;

function toDisplayAndFirst(r: StudentRow){
  const first = (r.firstName || r.first || r.First || r.first_name || '').toString().trim();
  const last  = (r.lastName  || r.last  || r.Last  || r.last_name  || '').toString().trim();
  const name  = (r.Name || `${first} ${last}`.trim()).toString().trim();
  const display = name || [first,last].filter(Boolean).join(' ').trim();
  const firstOnly = first || (display.split(' ')[0] || display);
  return { display: (display || firstOnly), first: firstOnly };
}

function inferPronouns(r: StudentRow): PronounSet {
  const raw = ((r.Pronouns || r.pronouns || r.gender || r.Gender) || '').toString().toLowerCase().trim();
  if (raw.includes('she')) return 'she/her';
  if (raw.includes('he')) return 'he/him';
  if (raw.includes('they')) return 'they/them';
  if (raw === 'female' || raw === 'girl' || raw === 'f') return 'she/her';
  if (raw === 'male' || raw === 'boy' || raw === 'm') return 'he/him';
  return '';
}

export default function StudentPicker({
  value, onChange, onPronouns, onFirstName, required
}: {
  value: string;
  onChange: (v: string) => void;
  onPronouns?: (p: PronounSet) => void;
  onFirstName?: (first: string) => void;
  required?: boolean;
}){
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    (async ()=>{
      try{
        const url = process.env.NEXT_PUBLIC_CONTACTS_CSV_URL as string | undefined;
        const r = await fetchCSV<StudentRow>(url);
        const cleaned = (r||[]).filter(x => {
          const { display, first } = toDisplayAndFirst(x);
          return (display || first);
        });
        cleaned.sort((a,b)=>{
          const A = toDisplayAndFirst(a).display.toLowerCase();
          const B = toDisplayAndFirst(b).display.toLowerCase();
          return A.localeCompare(B);
        });
        setRows(cleaned);
      }catch(e){
        console.error('StudentPicker: failed to load CSV', e);
        setRows([]);
      }
    })();
  }, []);

  useEffect(()=>{
    const onDoc = (e:MouseEvent)=>{
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as any)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return ()=>document.removeEventListener('mousedown', onDoc);
  }, []);

  const entries = useMemo(()=> rows.map(r => {
    const { display, first } = toDisplayAndFirst(r);
    const email = (r.parentEmail || r.Email || r.email || '').toString();
    const years = (r.years || r.Year || r.year || '').toString();
    return { display, first, email, years, row: r };
  }), [rows]);

  const filtered = useMemo(()=>{
    const qq = q.trim().toLowerCase();
    const base = !qq ? entries.slice(0, 100) : entries.filter(e =>
      e.display.toLowerCase().includes(qq) || e.email.toLowerCase().includes(qq) || e.years.toLowerCase().includes(qq)
    ).slice(0, 100);
    return base;
  }, [entries, q]);

  const pick = (e: {display:string; first:string; row:StudentRow}) => {
    onChange(e.display);
    onFirstName && onFirstName(e.first);
    onPronouns && onPronouns(inferPronouns(e.row));
    setQ('');
    setOpen(false);
  };

  const displayValue = open ? q : (value || q);

  return (
    <div className="relative" ref={rootRef} style={{position:'relative'}}>
      <input
        className="input"
        placeholder="Search student name or email…"
        value={displayValue}
        onChange={ev => setQ(ev.target.value)}
        onFocus={() => setOpen(true)}
        onKeyDown={ev => {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            const first = filtered[0];
            if (first) pick(first);
          }
          if (ev.key === 'Escape') {
            ev.preventDefault();
            setOpen(false);
            (ev.currentTarget as HTMLInputElement).blur();
          }
        }}
        required={required}
      />
      {open && (
        <div className="suggest-panel">
          {filtered.map((item, idx) => (
            <div key={item.display + '|' + idx} className="suggest-item" onClick={() => pick(item)}>
              <div>{item.display}</div>
              <div className="suggest-hint">{item.email || item.years}</div>
            </div>
          ))}
          {!filtered.length && <div className="suggest-item suggest-hint">No matches</div>}
        </div>
      )}
    </div>
  );
}
