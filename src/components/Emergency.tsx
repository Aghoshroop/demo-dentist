import Image from 'next/image';
import styles from './Emergency.module.css';
import { PhoneCall, CalendarPlus } from 'lucide-react';

export default function Emergency() {
  return (
    <section className={styles.emergencySection}>
      <div className={`container ${styles.container}`}>
        
        {/* Abstract Background Design */}
        <div className={styles.abstractShape1}></div>
        <div className={styles.abstractShape2}></div>
        
        <div className={styles.contentWrapper}>
          
          <div className={styles.textCol}>
            <div className={styles.badge}>24/7 Service</div>
            <h2 className={styles.title}>
              We will help in<br />
              <span className={styles.highlight}>Emergency</span>
            </h2>
            <p className={styles.subtitle}>
              Dental emergencies can happen at any time. Our dedicated team is available around the clock to provide immediate, pain-relieving care when you need it most.
            </p>
            
            <div className={styles.cardsRow}>
              <div className={styles.infoCard}>
                <div className={styles.iconWrapper} style={{ backgroundColor: '#eff6ff', color: '#3b82f6' }}>
                   <PhoneCall size={24} />
                </div>
                <div className={styles.cardTexts}>
                  <span className={styles.cardLabel}>Emergency Line</span>
                  <a href="tel:+1234567890" className={styles.cardValue}>+1 (234) 567-890</a>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconWrapper} style={{ backgroundColor: '#ecfdf5', color: '#10b981' }}>
                   <CalendarPlus size={24} />
                </div>
                <div className={styles.cardTexts}>
                  <span className={styles.cardLabel}>Book Online</span>
                  <span className={styles.cardValue}>Instant Booking</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.imageCol}>
            <div className={styles.imageBackdrop}></div>
            <Image 
              src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop" 
              alt="Emergency Dental Care"
              width={500}
              height={500}
              className={styles.mainImage}
            />
            
            {/* Overlay UI element */}
            <div className={styles.floatingAlert}>
               <div className={styles.pulsingDot}></div>
               <div>
                 <strong>Doctor is Available</strong>
                 <span>Wait time: &lt; 10 mins</span>
               </div>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
