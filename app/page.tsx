import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Strategies from '@/components/Strategies';
import Approach from '@/components/Approach';
import Leadership from '@/components/Leadership';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { site } from '@/content/site';
import { team } from '@/content/team';

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        {site.a11y.skipToContent}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Strategies />
        <Approach />
        <Leadership team={team} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
