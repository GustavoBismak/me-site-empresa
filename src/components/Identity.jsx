import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Diamond, Rocket } from 'lucide-react';

const identityItems = [
  {
    icon: <Target size={36} />,
    title: 'NOSSO PROPÓSITO',
    description: 'Transformar ideias em soluções digitais que geram resultados.'
  },
  {
    icon: <Eye size={36} />,
    title: 'NOSSA VISÃO',
    description: 'Ser referência em tecnologia e automação, impulsionando negócios para o futuro.'
  },
  {
    icon: <Diamond size={36} />,
    title: 'NOSSOS VALORES',
    description: '• Inovação • Qualidade\n• Compromisso • Transparência\n• Foco em resultados'
  },
  {
    icon: <Rocket size={36} />,
    title: 'TECNOLOGIA QUE MOVE.',
    description: 'RESULTADOS QUE FICAM.'
  }
];

export default function Identity() {
  return (
    <section id="identity" style={{ padding: '6rem 0', background: 'var(--color-primary)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {identityItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '2rem',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
                transition: 'transform 0.3s ease, background 0.3s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <div style={{ marginBottom: '1.5rem', opacity: 0.9 }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', letterSpacing: '0.5px' }}>
                {item.title}
              </h3>
              <p style={{ 
                fontSize: '0.95rem', 
                lineHeight: 1.6, 
                opacity: 0.9,
                whiteSpace: 'pre-line' 
              }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
