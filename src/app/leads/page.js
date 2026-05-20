// src/app/leads/page.js
import Link from 'next/link';

export default function Leads() {
  return (
    <div style={{ padding: '40px', backgroundColor: '#1e1e1e', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1>Leads Directory</h1>
      <p>Total Leads: 2 Potential Clients</p>
      
      <Link 
        href="/" 
        style={{ color: '#e2e8f0', textDecoration: 'underline', marginTop: '20px', display: 'inline-block' }}
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
}