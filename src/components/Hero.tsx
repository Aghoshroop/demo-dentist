import Image from 'next/image';
import { ShieldCheck, Clock, Users, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.backgroundGlow}></div>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Content Side */}
        <div className={styles.content}>
          <div className={`${styles.badge} animate-fade-in-up`}>
            <ShieldCheck size={16} className={styles.badgeIcon} />
            <span>Best Dental Care</span>
          </div>
          
          <h1 className={`${styles.title} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>
            Healthy teeth<br />
            is <span className={styles.highlight}>Wealth</span>
          </h1>
          
          <p className={`${styles.subtitle} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
            Experience world-class dental care with advanced technology and expert professionals. We offer comprehensive services for a healthy, beautiful smile.
          </p>
          
          <div className={`${styles.actions} animate-fade-in-up`} style={{ animationDelay: '0.3s' }}>
            <button className={styles.primaryBtn}>
              Make an Appointment <ArrowRight size={18} />
            </button>
            
            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <div className={styles.statIconWrapper}>
                  <Users size={20} className={styles.statIcon} />
                </div>
                <div className={styles.statText}>
                  <strong>10k+</strong>
                  <span>Happy Patients</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIconWrapper}>
                  <Clock size={20} className={styles.statIcon} />
                </div>
                <div className={styles.statText}>
                  <strong>15+</strong>
                  <span>Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Side */}
        <div className={`${styles.imageWrapper} animate-fade-in-up`} style={{ animationDelay: '0.4s' }}>
          <div className={styles.imageBackdrop}></div>
          <div className={styles.mainImageContainer}>
            <Image 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
              alt="Professional Dentist Team" 
              width={600} 
              height={700}
              className={styles.mainImage}
              priority
            />
          </div>
          
          {/* Floating Elements for "20k RS" Feel */}
          <div className={`${styles.floatingCard} ${styles.float1} animate-float`}>
            <div className={styles.cardGlow}></div>
            <div className={styles.cardContent}>
              <div className={styles.cardIcon}>🦷</div>
              <div className={styles.cardTexts}>
                <strong>Whitening</strong>
                <span>Special Offer</span>
              </div>
            </div>
          </div>

          <div className={`${styles.floatingCard} ${styles.float2} animate-float`} style={{ animationDelay: '-2s' }}>
             <div className={styles.cardContent}>
              <div className={styles.cardIcon} style={{ background: 'var(--success)', color: 'white' }}>✓</div>
              <div className={styles.cardTexts}>
                <strong>Certified</strong>
                <span>Professionals</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
