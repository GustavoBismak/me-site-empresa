import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Settings, Cloud } from 'lucide-react';

const services = [
  {
    icon: <Code2 size={32} />,
    title: 'Bismak Dev',
    subtitle: 'Desenvolvimento',
    description: 'Criamos softwares sob medida, desde aplicativos móveis até sistemas web complexos, utilizando as tecnologias mais modernas do mercado.',
    color: 'var(--color-primary)'
  },
  {
    icon: <Settings size={32} />,
    title: 'Bismak Flow',
    subtitle: 'Automação Inteligente',
    description: 'Otimize seus processos de negócios. Integramos sistemas e automatizamos fluxos de trabalho para aumentar a produtividade.',
    color: 'var(--color-secondary)'
  },
  {
    icon: <Cloud size={32} />,
    title: 'Soluções SaaS',
    subtitle: 'Software as a Service',
    description: 'Plataformas escaláveis em nuvem prontas para impulsionar seu negócio com alta disponibilidade e segurança.',
    color: '#3b82f6'
  }
];

export default function Services() {
  return (
    <section id="services" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Nossas Submarcas e <span className="text-gradient">Produtos</span></h2>
          <p className="section-subtitle">
            Ecossistema completo de soluções tecnológicas para atender todas as demandas do seu negócio.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '4rem'
        }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-panel"
              style={{
                padding: '2.5rem',
                borderRadius: '16px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = `0 15px 30px ${service.color}33`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
              }}
            >
              {/* Decorative background glow */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: service.color,
                filter: 'blur(50px)',
                opacity: 0.3,
                borderRadius: '50%'
              }} />

              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: `${service.color}15`,
                color: service.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                border: `1px solid ${service.color}33`
              }}>
                {service.icon}
              </div>
              
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>{service.title}</h3>
              <div style={{ color: service.color, fontWeight: 500, fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {service.subtitle}
              </div>
              <p style={{ color: 'var(--color-slate)', lineHeight: 1.7 }}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
