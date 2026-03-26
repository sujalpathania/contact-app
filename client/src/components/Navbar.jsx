import React from 'react';
import { BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass-panel flex-between" style={{ padding: '1rem 2rem', marginBottom: '2rem' }}>
      <div className="flex-center" style={{ gap: '0.75rem' }}>
        <div style={{ padding: '0.5rem', background: 'var(--accent)', borderRadius: '12px' }}>
          <BookOpen color="white" size={24} />
        </div>
        <h2 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.5rem' }}>Contact<span style={{ color: 'var(--accent)' }}>Book</span></h2>
      </div>
      <div>
        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}></span>
      </div>
    </nav>
  );
};

export default Navbar;
