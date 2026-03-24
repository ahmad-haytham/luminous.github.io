import { createApp } from 'vue';

// Components
import Navbar from './components/Navbar.js';
import Hero from './components/Hero.js';
import TrustStats from './components/TrustStats.js';
import Features from './components/Features.js';
import Process from './components/Process.js';
import Pricing from './components/Pricing.js';
import WhyUs from './components/WhyUs.js';
import Performance from './components/Performance.js';
import Faq from './components/Faq.js';
import Contact from './components/Contact.js';
import Footer from './components/Footer.js';

const App = {
  template: `
    <div class="app-wrapper">
      <Navbar />
      <Hero />
      <TrustStats />
      <Features />
      <Process />
      <Pricing />
      <WhyUs />
      <Performance />
      <Faq />
      <Contact />
      <Footer />
    </div>
  `,
  components: {
    Navbar,
    Hero,
    TrustStats,
    Features,
    Process,
    Pricing,
    WhyUs,
    Performance,
    Faq,
    Footer
  }
};

const app = createApp(App);
app.mount('#app');

// Intersection Observer for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Wait a small tick for Vue to mount the DOM
  setTimeout(() => {
    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
      observer.observe(el);
    });
  }, 100);
});
