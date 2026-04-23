import React from 'react';
import { motion } from 'framer-motion';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-dark)',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '4rem 0 2rem 0'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Logo width="38" height="38" />
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '1px', lineHeight: 1 }}>BISMAK</div>
              <div style={{ fontWeight: 400, fontSize: '0.65rem', letterSpacing: '3px', color: 'var(--color-secondary)' }}>SYSTEMS</div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '2rem',
            color: 'var(--color-slate)',
            fontSize: '0.9rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <a href="#services" style={{ transition: 'color 0.3s' }}>Serviços</a>
            <a href="#identity" style={{ transition: 'color 0.3s' }}>Identidade</a>
            <a href="#" style={{ transition: 'color 0.3s' }}>Política de Privacidade</a>
            <a href="#" style={{ transition: 'color 0.3s' }}>Termos de Uso</a>
          </div>

          <div style={{
            width: '100%',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.05)',
            margin: '1rem 0'
          }} />

          <p style={{
            color: 'var(--color-slate)',
            fontSize: '0.85rem',
            textAlign: 'center'
          }}>
            &copy; {new Date().getFullYear()} Bismak Systems. Todos os direitos reservados. <br/>
            Soluções Inteligentes. Código que Transforma.
          </p>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        footer a:hover { color: var(--color-secondary) !important; }
      `}} />
    </footer>
  );
}
