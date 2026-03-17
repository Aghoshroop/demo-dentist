"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Search, Menu, X } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11 19.93C7.06 19.43 4 16.05 4 12C4 7.95 7.06 4.57 11 4.07V19.93ZM13 4.07C16.94 4.57 20 7.95 20 12C20 16.05 16.94 19.43 13 19.93V4.07Z" fill="var(--brand-primary)"/>
              <circle cx="12" cy="12" r="3" fill="var(--brand-accent)"/>
            </svg>
          </div>
          <span className={styles.logoText}>
            Smile<span className={styles.logoHighlight}>Care</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <Link href="#home" className={styles.navLink}>Home</Link>
          <Link href="#services" className={styles.navLink}>Services</Link>
          <Link href="#about" className={styles.navLink}>About Us</Link>
          <Link href="#doctors" className={styles.navLink}>Doctors</Link>
          <Link href="#blog" className={styles.navLink}>Blog</Link>
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.iconButton} aria-label="Search">
            <Search size={20} />
          </button>
          
          <div className={styles.contactWrapper}>
            <div className={styles.contactIcon}>
              <Phone size={18} />
            </div>
            <div className={styles.contactInfo}>
              <span className={styles.contactLabel}>Call us now</span>
              <a href="tel:+1234567890" className={styles.contactNumber}>+1 (234) 567-890</a>
            </div>
          </div>
          
          <button className={styles.ctaButton}>
            Book Appointment
          </button>
          
          <button 
            className={styles.mobileMenuBtn} 
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className={styles.mobileNavOverlay}>
          <nav className={styles.mobileNav}>
            <Link href="#home" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link href="#services" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
            <Link href="#about" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
            <Link href="#doctors" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Doctors</Link>
            <Link href="#blog" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
            <button className={styles.mobileCtaButton}>Book Appointment</button>
          </nav>
        </div>
      )}
    </header>
  );
}
