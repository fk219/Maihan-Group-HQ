import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Companies from '@/components/Companies';
import Approach from '@/components/Approach';
import Leadership from '@/components/Leadership';
import News from '@/components/News';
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
        <Companies />
        <Approach />
        <Leadership team={team} />
        <News />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
