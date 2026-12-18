import React from 'react';
import { Helmet } from 'react-helmet-async';
import SectionHeading from '../../components/common/SectionHeading';
import GallerySection from '../../components/home/GallerySection';
import { COMPANY } from '../../data/company';
import heroAboutImg from '../../assets/images/hero-about.jpg';

export default function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>Gallery | {COMPANY.name}</title>
        <meta
          name="description"
          content="Explore photos and videos from SR Global Visas & Immigrations in Hyderabad."
        />
      </Helmet>

      <section className="relative bg-[#081C35] text-white py-20 lg:py-28 overflow-hidden">
        <img
          src={heroAboutImg}
          alt="SR Global Visas Gallery"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Gallery"
            title="Moments &"
            highlight="Global Stories."
            dark
            description="Highlights from our Hyderabad consultancy, client interactions, and international journeys."
          />
        </div>
      </section>

      <GallerySection />
    </>
  );
}
