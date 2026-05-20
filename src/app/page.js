// src/app/page.js
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div style={{ padding: '40px', backgroundColor: '#0d1117', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1>KME Solutions Dashboard</h1>
      <p>Welcome back! Here is your overview.</p>
      
      {/* The Next.js Link component allows instant, page-reload-free navigation */}
      <Link 
        href="/leads" 
        style={{ color: '#3182ce', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block', marginTop: '20px' }}
      >
        View Leads Directory →
      </Link>
    </div>
  );
}