import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import MainLayout from './layouts/MainLayout';
import SplashScreen from './components/animations/SplashScreen';

const HomePage = lazy(() => import('./pages/Home/HomePage'));
const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'));
const StudentVisaPage = lazy(() => import('./pages/StudentVisa/StudentVisaPage'));
const VisitVisaPage = lazy(() => import('./pages/VisitVisa/VisitVisaPage'));
const WorkVisaPage = lazy(() => import('./pages/WorkVisa/WorkVisaPage'));
const DestinationsPage = lazy(() => import('./pages/Destinations/DestinationsPage'));
const CountryDetailsPage = lazy(() => import('./pages/CountryDetails/CountryDetailsPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorks/HowItWorksPage'));
const GalleryPage = lazy(() => import('./pages/Gallery/GalleryPage'));
const TestimonialsPage = lazy(() => import('./pages/Testimonials/TestimonialsPage'));
const FAQsPage = lazy(() => import('./pages/FAQs/FAQsPage'));
const BookConsultationPage = lazy(() => import('./pages/BookConsultation/BookConsultationPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/Policies/PolicyPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/Policies/PolicyPages').then((m) => ({ default: m.TermsPage }))
);
const DisclaimerPage = lazy(() =>
  import('./pages/Policies/PolicyPages').then((m) => ({ default: m.DisclaimerPage }))
);

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F5EE]">
      <div className="w-8 h-8 border-2 border-[#C9A66B] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <SplashScreen />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#081C35',
            color: '#F8F5EE',
            border: '1px solid #C9A66B',
          },
        }}
      />
      <BrowserRouter>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/student-visa" element={<StudentVisaPage />} />
              <Route path="/services/visit-visa" element={<VisitVisaPage />} />
              <Route path="/services/work-visa" element={<WorkVisaPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:country" element={<CountryDetailsPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/faqs" element={<FAQsPage />} />
              <Route path="/book-consultation" element={<BookConsultationPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
