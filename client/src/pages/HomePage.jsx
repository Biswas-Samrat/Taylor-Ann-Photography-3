import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import IntroSection from '../components/home/IntroSection';
import FeaturedWork from '../components/home/FeaturedWork';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import CtaSection from '../components/home/CtaSection';

const HomePage = () => (
  <>
    <Helmet>
      <title>Taylor Ann Photography - Illinois Wedding &amp; Lifestyle Photographer</title>
      <meta name="description" content="Award-winning wedding, family, and lifestyle photographer based in Illinois. Capturing your most meaningful moments with elegance and emotion." />
      <meta property="og:title" content="Taylor Ann Photography" />
      <meta property="og:description" content="Illinois Wedding & Lifestyle Photographer" />
      <meta property="og:type" content="website" />
    </Helmet>
    <HeroSection />
    <IntroSection />
    <FeaturedWork />
    <ServicesPreview />
    <TestimonialsSlider />
    <CtaSection />
  </>
);

export default HomePage;
