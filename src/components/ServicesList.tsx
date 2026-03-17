import styles from './ServicesList.module.css';
import { Sparkles, Stethoscope, Baby, Star } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: <Sparkles size={28} />,
    title: 'Dental Implants',
    description: 'Restore your smile with our premium and durable implant solutions.',
    iconColor: '#3b82f6',
    bgColor: '#eff6ff'
  },
  {
    id: 2,
    icon: <Stethoscope size={28} />,
    title: 'High Quality Equipment',
    description: 'We use the latest medical technology for pain-free and precise treatments.',
    iconColor: '#10b981',
    bgColor: '#ecfdf5'
  },
  {
    id: 3,
    icon: <Baby size={28} />,
    title: 'Child Teeth Care',
    description: 'Specialized pedodontics focusing on your child\'s oral health and comfort.',
    iconColor: '#f59e0b',
    bgColor: '#fffbeb'
  },
  {
    id: 4,
    icon: <Star size={28} />,
    title: 'Teeth Whitening',
    description: 'Achieve a brighter, more confident smile with our professional whitening.',
    iconColor: '#6366f1',
    bgColor: '#eef2ff'
  }
];

export default function ServicesList() {
  return (
    <section className={styles.servicesSection} id="services">
      <div className={`container ${styles.container}`}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <span>Best Dental Care</span>
          </div>
          <h2 className={styles.title}>
            Healthy teeth<br />
            is <span className={styles.highlight}>Wealth</span>
          </h2>
          <p className={styles.subtitle}>
            Welcome to SmileCare Dental Clinic. We provide top-notch dental 
            services with advanced technology to ensure your comfort and well-being.
          </p>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`${styles.card} animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div 
                className={styles.iconWrapper} 
                style={{ backgroundColor: service.bgColor, color: service.iconColor }}
              >
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
