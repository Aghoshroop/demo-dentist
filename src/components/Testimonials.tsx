import Image from 'next/image';
import styles from './Testimonials.module.css';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Patient',
    content: 'SmileCare completely changed my view on dentistry. The staff is incredibly professional, the clinic is spotless, and my treatment was completely painless. Highly recommend!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Patient',
    content: 'I had a dental emergency and they got me in right away. Dr. Lee was fantastic and explained everything clearly before proceeding. Best dental experience I\'ve ever had.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Patient',
    content: 'Got my veneers done here and the results are stunning. The team really pays attention to detail and ensures you leave with a perfect, natural-looking smile.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>♥</span>
            <span>Testimonial</span>
          </div>
          <h2 className={styles.title}>
            What people <span className={styles.highlight}>say</span>
          </h2>
          <p className={styles.subtitle}>
            Don't just take our word for it. Here is what our satisfied patients have to say about their experience with our dental clinic.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className={styles.grid}>
          {testimonials.map((review, index) => (
            <div key={review.id} className={styles.card} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className={styles.quoteIconWrapper}>
                <Quote size={24} className={styles.quoteIcon} />
              </div>
              
              <div className={styles.reviewerInfo}>
                <Image 
                  src={review.image}
                  alt={review.name}
                  width={60}
                  height={60}
                  className={styles.reviewerImage}
                />
                <div className={styles.reviewerDetails}>
                  <h4 className={styles.reviewerName}>{review.name}</h4>
                  <p className={styles.reviewerRole}>{review.role}</p>
                </div>
              </div>

              <p className={styles.reviewContent}>"{review.content}"</p>
              
              <div className={styles.rating}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={styles.star}>★</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
