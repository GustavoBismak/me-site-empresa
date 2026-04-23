import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Code, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      paddingTop: '80px',
      overflow: 'hidden'
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '-10%',
        width: '50vw',
        height: '50vw',
        background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, rgba(13,27,42,0) 70%)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-5%',
        width: '60vw',
        height: '60vw',
        background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, rgba(13,27,42,0) 70%)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      
      {/* Grid Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        zIndex: 0,
        opacity: 0.5
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              padding: '0.5rem 1rem',
              background: 'rgba(37, 99, 235, 0.1)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              borderRadius: '50px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '2rem',
              color: 'var(--color-secondary)',
              fontWeight: 600,
              fontSize: '0.875rem'
            }}
          >
            <Rocket size={16} /> Bem-vindo ao futuro da tecnologia
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '1.5rem'
            }}
          >
            SOLUÇÕES <span className="text-gradient">INTELIGENTES.</span><br/>
            CÓDIGO QUE <span className="text-gradient">TRANSFORMA.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: '1.25rem',
              color: 'var(--color-slate)',
              marginBottom: '3rem',
              maxWidth: '600px'
            }}
          >
            Transformamos ideias em soluções digitais que geram resultados reais.
            Construímos o software que move o seu negócio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <a href="#services" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Nossas Soluções <ArrowRight size={20} />
            </a>
            <a href="https://wa.me/5593991315041" target="_blank" rel="noopener noreferrer" className="glass-panel" style={{ 
              padding: '1rem 2rem', 
              fontSize: '1.1rem', 
              borderRadius: '8px', 
              fontWeight: 600,
              transition: 'background 0.3s'
            }}>
              Falar com Especialista
            </a>
          </motion.div>
        </div>
        
        {/* Floating elements representing code/tech */}
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="glass-panel"
          style={{
            position: 'absolute',
            right: '5%',
            top: '20%',
            padding: '1rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}
        >
          <div style={{ background: 'var(--color-primary)', padding: '0.5rem', borderRadius: '8px' }}>
            <Code size={24} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-slate)' }}>Status</div>
            <div style={{ fontWeight: 600, color: 'var(--color-secondary)' }}>System Online</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
