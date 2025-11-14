import Link from 'next/link';

export default function Header(){
  return (
    <header className="header">
      <div className="header-inner container" style={{paddingLeft: '1rem', paddingRight:'1rem'}}>
        <div className="brand">
          Success <span className="accent">Tutoring</span> Portal
        </div>
        <nav className="nav">
          <Link href="/feedback" className="btn">Feedback</Link>
          <Link href="/print" className="btn">Print</Link>
          <Link href="/api/logout" className="btn">Logout</Link>
        </nav>
      </div>
    </header>
  );
}
