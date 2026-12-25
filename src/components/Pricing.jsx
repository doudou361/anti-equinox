import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Layers, HeartPulse, Gift, CalendarCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatDA, getPricingCategory } from '../lib/pricing';
import { openExternalUrl, buildWhatsAppUrl } from '../lib/openExternal';
import WhatsAppBlockedNotice from './WhatsAppBlockedNotice';

// ── Séance Libre — direct WhatsApp (not a subscription, no duration picker) ──

const SL_WA_URL = buildWhatsAppUrl(
  '213562838455',
  'Bonjour 👋, je souhaite réserver une Séance Libre (700 DA) à Équinox Sports Club.'
);

// ── Icons ─────────────────────────────────────────────────────────────────────

const DumbbellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/>
    <path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/>
    <line x1="3" x2="21" y1="10" y2="10"/>
    <path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>
    <path d="M8 18h.01"/><path d="M12 18h.01"/>
  </svg>
);

const WAIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// ── Plan row inside a category card ──────────────────────────────────────────

const PlanRow = ({ catName, plan, onBook, index, t }) => (
  <motion.div
    initial={{ opacity: 0, x: -8 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.3, delay: index * 0.05 }}
    className="plan-row"
    style={{
      display: 'flex', alignItems: 'center',
      padding: '0.8rem 0.95rem', borderRadius: '10px', gap: '12px',
      background: plan.recommended ? 'rgba(197,160,89,0.08)' : 'rgba(255,255,255,0.02)',
      border:     plan.recommended ? '1px solid rgba(197,160,89,0.35)' : '1px solid rgba(255,255,255,0.06)',
    }}
  >
    {/* Label */}
    <div className="plan-label" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
        <span className="plan-title" style={{ fontWeight: 700, fontSize: '0.96rem', color: '#F4F4F5', lineHeight: 1.25 }}>
          {t(`pricing.freq.${plan.frequency}`)}
        </span>
        {plan.recommended && (
          <span style={{
            fontSize: '9.5px', fontWeight: 700, color: '#C5A059',
            background: 'rgba(197,160,89,0.18)', padding: '0.1rem 0.42rem',
            borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.4px',
          }}>
            {t('pricing.popular')}
          </span>
        )}
      </div>
      <span className="plan-sub" style={{ fontSize: '12px', color: '#9A948A', lineHeight: 1.3 }}>
        {t(`pricing.sessions.${plan.sessions}`)}
      </span>
    </div>

    {/* Price */}
    <span className="plan-price" style={{
      fontWeight: 700, fontSize: '1rem', color: '#C5A059',
      whiteSpace: 'nowrap', flexShrink: 0, textAlign: 'right',
    }}>
      {formatDA(plan.monthlyRate)}
    </span>

    {/* CTA */}
    <button
      className="plan-cta"
      onClick={() => onBook(catName, plan)}
      style={{
        padding: '0.44rem 0.85rem',
        fontSize: '0.82rem',
        fontWeight: 700,
        borderRadius: '7px',
        flexShrink: 0,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        background: 'rgba(197,160,89,0.14)',
        color: '#C5A059',
        border: '1px solid rgba(197,160,89,0.42)',
        transition: 'all 0.18s',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#C5A059'; e.currentTarget.style.color = '#0A0A0A'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(197,160,89,0.14)'; e.currentTarget.style.color = '#C5A059'; }}
    >
      {t('pricing.bookBtn')}
    </button>
  </motion.div>
);

// ── Category section card ─────────────────────────────────────────────────────

const CategoryCard = ({ cat, catKey, icon, onBook, onCrossfitClick, showValidity = false, delay = 0, t }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass pricing-card"
    style={{
      borderRadius: '16px', padding: '2rem',
      border: catKey === 'muscCF' ? '1px solid rgba(197,160,89,0.28)' : '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column', gap: '1.15rem',
    }}
  >
    {/* Header */}
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem' }}>
      <div style={{ color: 'var(--gold-primary)', flexShrink: 0, marginTop: '2px' }}>{icon}</div>
      <div>
        <h3 style={{ color: '#F4F4F5', fontSize: '1.3rem', margin: 0, lineHeight: 1.2, fontFamily: 'var(--font-heading)' }}>
          {t(`pricing.planNames.${catKey}`)}
        </h3>
        <p style={{ color: '#9A948A', fontSize: '13px', margin: '0.25rem 0 0', lineHeight: 1.5 }}>
          {t(`pricing.desc.${catKey}`)}
        </p>
      </div>
    </div>

    {/* Plan rows */}
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {cat.plans.map((plan, i) => (
        <PlanRow key={plan.id} catName={cat.name} plan={plan} onBook={onBook} index={i} t={t} />
      ))}
    </div>

    {(showValidity || onCrossfitClick) && (
      <div style={{
        marginTop: 'auto', paddingTop: '0.5rem',
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
      }}>
        {showValidity && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            fontSize: '12px', color: '#9A948A', fontWeight: 600,
          }}>
            <CalendarCheck size={15} color="#C5A059" />
            {t('pricing.validityNote')}
          </span>
        )}

        {onCrossfitClick && (
          <button
            onClick={onCrossfitClick}
            style={{
              background: 'transparent',
              border: '1px solid rgba(197,160,89,0.35)', color: '#C5A059',
              padding: '0.5rem 0.9rem', borderRadius: '8px', fontSize: '0.85rem',
              fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(197,160,89,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            {t('pricing.seeSchedule')}
          </button>
        )}
      </div>
    )}
  </motion.div>
);

// ── Main Pricing component ────────────────────────────────────────────────────

const Pricing = ({ onPlanBook, onCrossfitClick }) => {
  const { t, tList } = useLanguage();
  const [waBlocked, setWaBlocked] = useState(false);

  const muscCT = getPricingCategory('musculation_cross_training');
  const muscCF = getPricingCategory('musculation_avec_crossfit');
  const vip    = getPricingCategory('pack_vip');
  const libre  = getPricingCategory('seance_libre');

  const openModal = (catName, plan) =>
    onPlanBook({
      id: plan.id,
      name: catName,
      frequency: plan.frequency,
      monthlyRate: plan.monthlyRate,
      allowMultiActivity: plan.allowMultiActivity,
    });

  const specialOffers = [
    { label: t('pricing.offer3mLabel'),  badge: t('pricing.offer3mBadge') },
    { label: t('pricing.offer6mLabel'),  badge: t('pricing.offer6mBadge') },
    { label: t('pricing.offer12mLabel'), badge: t('pricing.offer12mBadge') },
  ];

  return (
    <section id="pricing" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-card)' }}>
      <div className="container">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            {t('pricing.title')}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        {/* Row 1 — Musculation / Cross Training + Musculation & CrossFit */}
        <div className="pricing-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
          gap: '1.75rem',
          marginBottom: '1.75rem',
          alignItems: 'stretch',
        }}>
          <CategoryCard
            cat={muscCT}
            catKey="muscCT"
            icon={<DumbbellIcon />}
            onBook={openModal}
            showValidity
            delay={0}
            t={t}
          />
          <CategoryCard
            cat={muscCF}
            catKey="muscCF"
            icon={<DumbbellIcon />}
            onBook={openModal}
            onCrossfitClick={onCrossfitClick}
            showValidity
            delay={0.1}
            t={t}
          />
        </div>

        {/* Row 2 — Cardio 100% Gratuit Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="glass pricing-card"
          style={{
            borderRadius: '14px', padding: '1.35rem 1.75rem',
            marginBottom: '1.75rem',
            border: '1px solid rgba(197,160,89,0.35)',
            background: 'linear-gradient(90deg, rgba(197,160,89,0.10) 0%, rgba(197,160,89,0.03) 50%, rgba(197,160,89,0.10) 100%)',
            textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#C5A059' }}>
            <HeartPulse size={20} strokeWidth={2} />
            <span style={{
              fontFamily: 'var(--font-heading)', fontSize: '1.35rem',
              fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#F4F4F5',
            }}>
              {t('pricing.cardioTitle')}
            </span>
          </div>
          <p style={{ margin: 0, color: '#D4D4D8', fontSize: '0.92rem', maxWidth: '680px' }}>
            {t('pricing.cardioDesc')}
          </p>
        </motion.div>

        {/* Row 3 — Option Multi-Activités + Offres Spéciales */}
        <div className="pricing-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.75rem',
          marginBottom: '1.75rem',
          alignItems: 'stretch',
        }}>

          {/* Option Multi-Activités Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass pricing-card"
            style={{
              borderRadius: '16px', padding: '2rem',
              border: '1px solid rgba(197,160,89,0.35)',
              background: 'linear-gradient(180deg, rgba(197,160,89,0.07) 0%, rgba(255,255,255,0.02) 100%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
              gap: '0.9rem', justifyContent: 'center',
            }}
          >
            <div style={{
              width: '50px', height: '50px', borderRadius: '12px',
              background: 'rgba(197,160,89,0.14)', border: '1px solid rgba(197,160,89,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C5A059',
            }}>
              <Layers size={26} strokeWidth={1.75} />
            </div>

            <h3 style={{
              color: '#F4F4F5', fontSize: '1.35rem', margin: 0,
              fontFamily: 'var(--font-heading)', letterSpacing: '0.5px', textTransform: 'uppercase',
            }}>
              {t('pricing.multiActivityTitle')}
            </h3>

            <div style={{
              background: 'linear-gradient(135deg, #D9B36C 0%, #B88E3F 100%)',
              color: '#0A0A0A', fontWeight: 900, fontSize: '1.2rem',
              padding: '0.45rem 1.25rem', borderRadius: '999px',
              fontFamily: 'var(--font-heading)', letterSpacing: '0.4px',
              boxShadow: '0 6px 20px rgba(197,160,89,0.25)',
            }}>
              {t('pricing.multiActivityPrice')}
            </div>

            <p style={{ color: '#E4E4E7', fontSize: '0.95rem', margin: '0.2rem 0 0', lineHeight: 1.5, maxWidth: '320px' }}>
              {t('pricing.multiActivityDesc')}
            </p>
            <p style={{ color: '#9A948A', fontSize: '12px', margin: 0 }}>
              {t('pricing.multiActivityHint')}
            </p>
          </motion.div>

          {/* Offres Spéciales Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass pricing-card"
            style={{
              borderRadius: '16px', padding: '2rem',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.4rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', color: '#C5A059' }}>
              <Gift size={24} strokeWidth={1.75} />
              <h3 style={{
                margin: 0, fontSize: '1.5rem', fontFamily: 'var(--font-heading)',
                textTransform: 'uppercase', letterSpacing: '0.8px', color: '#F4F4F5',
              }}>
                {t('pricing.specialOffersTitle')}
              </h3>
            </div>

            <div className="special-offers-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.85rem' }}>
              {specialOffers.map((offer) => (
                <div
                  key={offer.label}
                  className="special-offer-card"
                  style={{
                    borderRadius: '12px', padding: '1.15rem 0.65rem',
                    background: 'rgba(197,160,89,0.06)',
                    border: '1px solid rgba(197,160,89,0.28)',
                    textAlign: 'center',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.55rem',
                  }}
                >
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem',
                    fontSize: '0.9rem', fontWeight: 700, color: '#E4E4E7',
                  }}>
                    <CalendarCheck size={14} color="#C5A059" />
                    {offer.label}
                  </span>
                  <span className="special-offer-badge" style={{
                    background: 'linear-gradient(135deg, #D9B36C 0%, #B88E3F 100%)',
                    color: '#0A0A0A', fontWeight: 900, fontSize: '0.88rem',
                    padding: '0.35rem 0.65rem', borderRadius: '8px', lineHeight: 1.2,
                    width: '100%',
                  }}>
                    {offer.badge}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Row 4 — Pack VIP + Séance Libre */}
        <div className="pricing-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.75rem',
          alignItems: 'stretch',
        }}>

          {/* ── Pack VIP ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.01, borderColor: 'rgba(197,160,89,0.70)', boxShadow: '0 12px 35px rgba(197,160,89,0.20)' }}
            className="glass pricing-card"
            style={{
              borderRadius: '16px', padding: '2rem',
              border: '1px solid rgba(197,160,89,0.35)',
              background: 'rgba(197,160,89,0.03)',
              display: 'flex', flexDirection: 'column', gap: '1.15rem',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
          >
            {/* Crown + title */}
            <div style={{ textAlign: 'center' }}>
              <Crown
                size={28}
                strokeWidth={1.75}
                color="#C5A059"
                style={{
                  display: 'block', margin: '0 auto 0.6rem',
                  filter: 'drop-shadow(0 0 8px rgba(197,160,89,0.45))',
                }}
              />
              <h3 style={{ color: '#F4F4F5', fontSize: '1.65rem', margin: '0 0 0.35rem', fontFamily: 'var(--font-heading)' }}>
                {t('pricing.planNames.vip')}
              </h3>
              <p style={{ color: '#9A948A', fontSize: '13px', margin: '0 0 0.85rem', lineHeight: 1.5 }}>{t('pricing.desc.vip')}</p>
              <div style={{ fontSize: '1.9rem', fontWeight: 900, color: '#C5A059', fontFamily: 'var(--font-heading)' }}>
                {formatDA(vip.plans[0].monthlyRate)}
                <span style={{ fontSize: '0.95rem', fontWeight: 400, color: '#9A948A' }}>{t('pricing.pricePerMonth')}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.45rem' }}>
              {tList('pricing.benefits').map((b, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '13.5px', color: '#F4F4F5' }}>
                  <span style={{ color: '#C5A059', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  {b}
                </div>
              ))}
            </div>

            <button
              className="btn-glow"
              onClick={() => openModal(vip.name, vip.plans[0])}
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', borderRadius: '8px', marginTop: 'auto' }}
            >
              {t('pricing.bookVip')}
            </button>
          </motion.div>

          {/* ── Séance Libre ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            whileHover={{ scale: 1.01, borderColor: 'rgba(197,160,89,0.45)' }}
            className="glass pricing-card"
            style={{
              borderRadius: '16px', padding: '2rem',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem',
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px', margin: '0 auto 0.75rem',
                background: 'rgba(197,160,89,0.12)', border: '1px solid rgba(197,160,89,0.30)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C5A059',
              }}>
                <CalendarIcon />
              </div>
              <h3 style={{ color: '#F4F4F5', fontSize: '1.65rem', margin: '0 0 0.35rem', fontFamily: 'var(--font-heading)' }}>
                {t('pricing.planNames.libre')}
              </h3>
              <p style={{ color: '#9A948A', fontSize: '13px', margin: '0 0 1rem', lineHeight: 1.5 }}>
                {t('pricing.desc.libre')}
              </p>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#C5A059', fontFamily: 'var(--font-heading)' }}>
                {formatDA(libre.plans[0].monthlyRate)}
                <span style={{ fontSize: '0.95rem', fontWeight: 400, color: '#9A948A' }}>{t('pricing.pricePerSession')}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: 'auto' }}>
              <button
                onClick={() => setWaBlocked(!openExternalUrl(SL_WA_URL))}
                style={{
                  width: '100%', padding: '0.85rem 1rem', borderRadius: '8px',
                  background: 'rgba(197,160,89,0.14)', border: '1px solid rgba(197,160,89,0.45)',
                  color: '#C5A059', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#C5A059'; e.currentTarget.style.color = '#0A0A0A'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(197,160,89,0.14)'; e.currentTarget.style.color = '#C5A059'; }}
              >
                <WAIcon />
                {t('pricing.bookSession')}
              </button>

              {waBlocked && <WhatsAppBlockedNotice url={SL_WA_URL} />}
            </div>
          </motion.div>

        </div>

        {/* Row 5 — Validité des abonnements : 1 Mois prominent bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="glass pricing-card"
          style={{
            marginTop: '1.75rem',
            borderRadius: '14px',
            padding: '1.15rem 1.75rem',
            border: '1px solid rgba(197,160,89,0.40)',
            background: 'linear-gradient(90deg, rgba(197,160,89,0.08) 0%, rgba(15,15,18,0.9) 50%, rgba(197,160,89,0.08) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.9rem',
          }}
        >
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
            border: '1.5px solid #C5A059',
            background: 'rgba(197,160,89,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#C5A059',
          }}>
            <CalendarCheck size={20} strokeWidth={1.85} />
          </div>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            fontWeight: 700,
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            color: '#F4F4F5',
          }}>
            {t('pricing.validityNote')}
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
