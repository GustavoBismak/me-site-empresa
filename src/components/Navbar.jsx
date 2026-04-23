import React from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: '1rem 0',
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <Logo width="45" height="45" />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '1px', lineHeight: 1 }}>BISMAK</div>
            <div style={{ fontWeight: 400, fontSize: '0.75rem', letterSpacing: '4px', color: 'var(--color-secondary)' }}>SYSTEMS</div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: 'none', gap: '2rem', alignItems: 'center' }}
          className="nav-links"
        >
          <a href="#services" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Serviços</a>
          <a href="#identity" style={{ fontWeight: 500, transition: 'color 0.3s' }}>Identidade</a>
          <a href="https://wa.me/5593991315041" target="_blank" rel="noopener noreferrer" className="btn-primary">Fale Conosco</a>
        </motion.div>

        <button style={{ color: '#fff', display: 'flex' }} className="mobile-menu-btn">
          <Menu size={28} />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          .nav-links { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        .nav-links a:not(.btn-primary):hover { color: var(--color-secondary); }
      `}} />
    </nav>
  );
}
