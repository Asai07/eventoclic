"use client";
import React, { useState } from 'react';
import { Nav } from '@/components/landing/navbar';
import { S1Hero } from '@/components/landing/hero-section';
import { S2Confidence, S3Problem } from '@/components/landing/problem-section';
import { S4Solution, S5QRDay } from '@/components/landing/solution-section';
import { S6HowItWorks, S7Bifurcation } from '@/components/landing/how-it-works-section';
import { S8Plans } from '@/components/landing/pricing-plans';
import { S8ComparisonTable } from '@/components/landing/comparative-table-section';
import { S9Quiz } from '@/components/landing/quiz-section';
import { S10Explanatory } from '@/components/landing/explanatory-section';
import { SGallery } from '@/components/landing/gallery-section';
import { S9Testimonials, S10FAQ, S11CTAFinal } from '@/components/landing/faq-cta-section';
import { Footer } from '@/components/landing/footer';
import { StickyWA } from '@/components/landing/sticky-wa';

export default function Page() {
  const [choice, setChoice] = useState<string | null>(null);

  return (
    <div>
      <Nav />
      <S1Hero />
      <S2Confidence />
      <S3Problem />
      <S4Solution />
      <S5QRDay />
      <S6HowItWorks />
      <S7Bifurcation choice={choice} setChoice={setChoice} />
      <S8Plans choice={choice} />
      <S8ComparisonTable />
      <S9Quiz />
      <S10Explanatory />
      <SGallery />
      <S9Testimonials />
      <S10FAQ />
      <S11CTAFinal />
      <Footer />
      <StickyWA />
    </div>
  );
}
