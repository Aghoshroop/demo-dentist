"use client";

import { useState } from 'react';
import styles from './DetailedServices.module.css';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const tabs = [
  { id: 'implants', title: 'Dental Implants' },
  { id: 'cosmetic', title: 'Cosmetic Dentistry' },
  { id: 'ortho', title: 'Clinical Orthodontics' },
];

const tabContent = {
  implants: {
    title: 'Dental veneers to smile makeovers, we offer various options.',
    description: 'Welcome to SmileCare Dental Clinic. We provide top-notch dental services with advanced technology to ensure your comfort and well-being.',
    features: ['Composite Bonding', 'White Fillings', 'Inlays and Onlays', 'Teeth Whitening'],
    image: 'https://images.unsplash.com/photo-1598256989436-1e6dcb4e33d0?q=80&w=800&auto=format&fit=crop'
  },
  cosmetic: {
    title: 'Enhance your smile with our advanced cosmetic procedures.',
    description: 'From whitening to complete smile makeovers, our cosmetic treatments are designed to give you the confidence you deserve.',
    features: ['Veneers', 'Gum Contouring', 'Smile Makeovers', 'Clear Aligners'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop'
  },
  ortho: {
    title: 'Straighten your teeth for a perfect, healthy alignment.',
    description: 'We offer traditional braces and invisible aligners to correct misalignments and improve your overall oral health effectively.',
    features: ['Invisible Braces', 'Retainers', 'Jaw Alignment', 'Pediatric Ortho'],
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop'
  }
};

export default function DetailedServices() {
  const [activeTab, setActiveTab] = useState('implants');
  const activeContent = tabContent[activeTab as keyof typeof tabContent];

  return (
    <section className={styles.detailedServices}>
      <div className={`container ${styles.container}`}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeLine}></span>
            <span>All Dental Services</span>
          </div>
          <h2 className={styles.title}>
            We offer best <span className={styles.highlight}>Services</span>
          </h2>
        </div>

        <div className={styles.contentArea}>
          {/* Tabs Sidebar */}
          <div className={styles.tabsCol}>
            <div className={styles.tabsContainer}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={styles.tabIndicator}></span>
                  {tab.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Content Body */}
          <div className={styles.contentCol}>
            <div className={styles.contentCard}>
              <div className={styles.textContent}>
                 <h3 className={styles.contentTitle}>{activeContent.title}</h3>
                 <p className={styles.contentDesc}>{activeContent.description}</p>
                 
                 <ul className={styles.featuresList}>
                   {activeContent.features.map((feature, idx) => (
                     <li key={idx} className={styles.featureItem}>
                       <CheckCircle2 size={18} className={styles.featureIcon} />
                       {feature}
                     </li>
                   ))}
                 </ul>
                 
                 <button className={styles.learnMoreBtn}>
                   Learn More <ArrowRight size={16} />
                 </button>
              </div>

              <div className={styles.imageContent}>
                <Image 
                  src={activeContent.image} 
                  alt={activeContent.title}
                  width={500}
                  height={400}
                  className={styles.tabImage}
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
