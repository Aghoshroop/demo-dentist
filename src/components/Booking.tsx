import styles from './Booking.module.css';
import { Calendar, User, Phone, CheckCircle } from 'lucide-react';

export default function Booking() {
  return (
    <section className={styles.bookingSection} id="book">
      <div className={`container ${styles.container}`}>
        
        <div className={styles.bookingContainer}>
          
          {/* Left Column: Text & Trust Signals */}
          <div className={styles.infoColumn}>
            <div className={styles.badge}>
              <span className={styles.badgeLine}></span>
              <span>Online Booking</span>
            </div>
            <h2 className={styles.title}>
              Schedule Your <br />
              <span className={styles.highlight}>Premium Experience</span>
            </h2>
            <p className={styles.subtitle}>
              Experience tailored dental care like never before. Book your appointment today and get a <strong>20% discount</strong> on your first visit.
            </p>
            
            <div className={styles.trustIndicators}>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrapper}>
                  <CheckCircle size={20} className={styles.trustIcon} />
                </div>
                <div className={styles.trustText}>
                  <h4>Certified Dentists</h4>
                  <p>World-class professionals</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrapper}>
                  <CheckCircle size={20} className={styles.trustIcon} />
                </div>
                <div className={styles.trustText}>
                  <h4>Advanced Technology</h4>
                  <p>State-of-the-art equipment</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustIconWrapper}>
                  <CheckCircle size={20} className={styles.trustIcon} />
                </div>
                <div className={styles.trustText}>
                  <h4>Painless Procedures</h4>
                  <p>Designed for your comfort</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className={styles.formColumn}>
            <div className={styles.formBackdrop}></div>
            <form className={styles.bookingForm}>
               <h3 className={styles.formTitle}>Book Your Slot</h3>
               <p className={styles.formSubtitle}>Takes less than a minute</p>
               
               <div className={styles.inputGroup}>
                 <User className={styles.inputIcon} size={20} />
                 <input type="text" placeholder="Full Name" className={styles.inputField} required />
                 <span className={styles.inputBorder}></span>
               </div>
               
               <div className={styles.inputGroup}>
                 <Phone className={styles.inputIcon} size={20} />
                 <input type="tel" placeholder="Phone Number" className={styles.inputField} required />
                 <span className={styles.inputBorder}></span>
               </div>

               <div className={styles.inputGroup}>
                 <Calendar className={styles.inputIcon} size={20} />
                 <input type="date" className={styles.inputField} required />
                 <span className={styles.inputBorder}></span>
               </div>

               <button type="button" className={styles.submitBtn}>
                 Confirm Appointment
                 <span className={styles.btnGlow}></span>
               </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
