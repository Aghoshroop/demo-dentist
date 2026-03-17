import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ServicesList from '@/components/ServicesList';
import DetailedServices from '@/components/DetailedServices';
import CareFeatures from '@/components/CareFeatures';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Emergency from '@/components/Emergency';
import Booking from '@/components/Booking';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesList />
        <DetailedServices />
        <CareFeatures />
        <Team />
        <Testimonials />
        <Emergency />
        <Booking />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
