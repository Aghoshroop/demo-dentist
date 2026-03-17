import styles from './Footer.module.css';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        
        {/* Main Footer Content */}
        <div className={styles.grid}>
          
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.06 19.43 4 16.05 4 12C4 7.95 7.06 4.57 11 4.07V19.93ZM13 4.07C16.94 4.57 20 7.95 20 12C20 16.05 16.94 19.43 13 19.93V4.07Z" fill="white"/>
                  <circle cx="12" cy="12" r="3" fill="#0ea5e9"/>
                </svg>
              </div>
              <span className={styles.logoText}>SmileCare</span>
            </Link>
            <p className={styles.brandDesc}>
              Providing the best dental care and treatments for you and your family to ensure healthy and beautiful smiles.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}><Facebook size={18} /></a>
              <a href="#" className={styles.socialLink}><Twitter size={18} /></a>
              <a href="#" className={styles.socialLink}><Instagram size={18} /></a>
              <a href="#" className={styles.socialLink}><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li><Link href="#home">Home</Link></li>
              <li><Link href="#about">About Us</Link></li>
              <li><Link href="#services">Services</Link></li>
              <li><Link href="#doctors">Our Doctors</Link></li>
              <li><Link href="#blog">Latest Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Our Services</h4>
            <ul className={styles.linksList}>
              <li><Link href="#">Dental Implants</Link></li>
              <li><Link href="#">Teeth Whitening</Link></li>
              <li><Link href="#">Cosmetic Dentistry</Link></li>
              <li><Link href="#">Orthodontics</Link></li>
              <li><Link href="#">Emergency Care</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.contactCol}>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={18} className={styles.contactIcon} />
                <span>123 Dental Way, New York, NY 10001</span>
              </li>
              <li>
                <Phone size={18} className={styles.contactIcon} />
                <span>+1 (234) 567-890</span>
              </li>
              <li>
                <Mail size={18} className={styles.contactIcon} />
                <span>contact@smilecare.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} SmileCare Dental Clinic. All Rights Reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
