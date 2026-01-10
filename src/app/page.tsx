import { Hero } from '@/components/landing/hero';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Benefits } from '@/components/landing/benefits';
import { IdealFor } from '@/components/landing/ideal-for';
import { WhatYouGet } from '@/components/landing/what-you-get';
import { Bonuses } from '@/components/landing/bonuses';
import { Pricing } from '@/components/landing/pricing';
import { Guarantee } from '@/components/landing/guarantee';
import { Faq } from '@/components/landing/faq';
import { Comparison } from '@/components/landing/comparison';
import { MaterialsPreview } from '@/components/landing/materials-preview';

export default function Home() {
  return (
    <>
      <Hero />
      <MaterialsPreview />
      <HowItWorks />
      <Comparison />
      <Benefits />
      <IdealFor />
      <WhatYouGet />
      <Bonuses />
      <Pricing />
      <Guarantee />
      <Faq />
    </>
  );
}
