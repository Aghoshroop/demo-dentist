import Image from 'next/image';
import styles from './Team.module.css';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

const team = [
  {
    id: 1,
    name: 'Dr. Maria Lee',
    role: 'Lead Dentist',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Dr. James Low',
    role: 'Orthodontist',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Dr. Adam Leo',
    role: 'Cosmetic Dentist',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1537368910025-702800a297e6?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Dr. Diana Leo',
    role: 'Pediatric Dentist',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1594824436998-ddbaaaa67da0?q=80&w=400&auto=format&fit=crop'
  }
];

export default function Team() {
  return (
    <section className={styles.teamSection} id="doctors">
      <div className={`container ${styles.container}`}>
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
             <span className={styles.badgeLine}></span>
             <span>Meet Our Experts</span>
          </div>
          <div className={styles.headerRow}>
            <h2 className={styles.title}>Our Expert <span className={styles.highlight}>Dentists</span></h2>
            <button className={styles.viewAllBtn}>View All Team</button>
          </div>
        </div>

        {/* Team Grid */}
        <div className={styles.grid}>
          {team.map((doctor, index) => (
            <div key={doctor.id} className={styles.card} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={doctor.image} 
                  alt={doctor.name}
                  width={300}
                  height={350}
                  className={styles.image}
                />
                {/* Overlay social links */}
                <div className={styles.socialOverlay}>
                  <button className={styles.socialBtn}><Facebook size={18} /></button>
                  <button className={styles.socialBtn}><Twitter size={18} /></button>
                  <button className={styles.socialBtn}><Linkedin size={18} /></button>
                </div>
              </div>
              
              <div className={styles.info}>
                <h3 className={styles.name}>{doctor.name}</h3>
                <p className={styles.role}>{doctor.role}</p>
                
                <div className={styles.rating}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={styles.star}>★</span>
                  ))}
                  <span className={styles.ratingNumber}>({doctor.rating})</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
