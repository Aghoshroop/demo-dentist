import Image from 'next/image';
import styles from './CareFeatures.module.css';

export default function CareFeatures() {
  return (
    <section className={styles.careSection}>
      <div className={`container ${styles.container}`}>
        
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeLine}></span>
            <span>World-Class Facility</span>
          </div>
          <h2 className={styles.title}>
            Experience <span className={styles.highlight}>Unmatched</span> Dental Care
          </h2>
          <p className={styles.subtitle}>
            Our clinic combines state-of-the-art technology with a relaxing, luxurious atmosphere to ensure your visit is as comfortable and efficient as possible.
          </p>
        </div>

        {/* Bento Box Grid */}
        <div className={styles.bentoGrid}>
          
          {/* Main Feature - Large Card */}
          <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
            <Image 
              src="https://images.unsplash.com/photo-1598256989436-1e6dcb4e33d0?q=80&w=800&auto=format&fit=crop" 
              alt="State of the art dental clinic"
              layout="fill"
              objectFit="cover"
              className={styles.bentoImage}
            />
            <div className={styles.bentoOverlay}>
              <div className={styles.bentoContent}>
                <h3>Modern Equipment</h3>
                <p>We use the latest technology for precise and painless treatments.</p>
              </div>
            </div>
          </div>

          {/* Secondary Feature - Top Right */}
          <div className={styles.bentoCard}>
            <Image 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&auto=format&fit=crop" 
              alt="Relaxing Environment"
              layout="fill"
              objectFit="cover"
              className={styles.bentoImage}
            />
            <div className={styles.bentoOverlay}>
              <div className={styles.bentoContent}>
                <h3>Luxurious Atmosphere</h3>
                <p>A spa-like environment to ease any anxiety.</p>
              </div>
            </div>
          </div>

          {/* Third Feature - Bottom Right */}
          <div className={styles.bentoCard}>
            <div className={styles.statsCard}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>10k+</span>
                <span className={styles.statLabel}>Happy Smiles</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>15+</span>
                <span className={styles.statLabel}>Years Expertise</span>
              </div>
            </div>
            <div className={styles.bentoOverlay}>
               <div className={styles.bentoContent}>
                <h3>Proven Excellence</h3>
                <p>Trusted by thousands for world-class dental results.</p>
              </div>
            </div>
          </div>

        </div>

        <div className={styles.footerAction}>
           <button className={styles.ctaBtn}>
             Take a Virtual Tour
             <span className={styles.btnGlow}></span>
           </button>
        </div>
      </div>
    </section>
  );
}
