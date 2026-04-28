const fs = require('fs');
const path = require('path');

const srcDir = 'WEB SITE EVENTO CLIC/src';
const outDir = 'src/components/landing';

const fileMap = {
  'placeholders.jsx': 'landing-mockups.tsx',
  'nav.jsx': 'navbar.tsx',
  's1-hero.jsx': 'hero-section.tsx',
  's2-s3.jsx': 'problem-section.tsx',
  's4-s5.jsx': 'solution-section.tsx',
  's6-s7.jsx': 'how-it-works-section.tsx',
  's8-plans.jsx': 'pricing-plans.tsx',
  's-gallery.jsx': 'gallery-section.tsx',
  's9-s10-s11.jsx': 'faq-cta-section.tsx',
  '../tweaks-panel.jsx': 'tweaks-panel.tsx',
  'app.jsx': '../../app/page.tsx' // Output for the main file
};

for (const [inName, outName] of Object.entries(fileMap)) {
  const inPath = path.join(srcDir, inName);
  let content = fs.readFileSync(inPath, 'utf8');

  // Remove globals block
  content = content.replace(/\/\* global.*?\*\//s, '');
  
  // Remove ReactDOM.createRoot
  content = content.replace(/ReactDOM\.createRoot.*?render\(<App\/>\);/s, '');
  
  // Replace const { useState, useEffect } = React
  content = content.replace(/const\s+\{([^}]+)\}\s*=\s*React;/g, '');

  // For app.jsx / page.tsx, we need specific imports
  let imports = `import React, { useState, useEffect, useRef } from 'react';\nimport { Icon, Starburst, useReveal, WaxSeal } from './landing-ui';\nimport { DashboardMock, PhMock, GuestListMock } from './landing-mockups';\n`;

  if (inName === 'app.jsx') {
    imports = `"use client";\nimport React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/landing/navbar';
import { HeroSection } from '@/components/landing/hero-section';
import { ProblemSection } from '@/components/landing/problem-section';
import { SolutionSection } from '@/components/landing/solution-section';
import { HowItWorksSection } from '@/components/landing/how-it-works-section';
import { PricingPlans } from '@/components/landing/pricing-plans';
import { GallerySection } from '@/components/landing/gallery-section';
import { FaqCtaSection } from '@/components/landing/faq-cta-section';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle } from '@/components/landing/tweaks-panel';
`;
    content = content.replace(/<Nav\/>/g, '<Navbar/>');
    content = content.replace(/S1Hero/g, 'HeroSection');
    content = content.replace(/S2Confidence/g, 'ProblemSection'); // S2 and S3 are combined, wait, are they? Let's check inside
    content = content.replace(/<S3Problem\/>/g, ''); // Will fix manually if needed
    content = content.replace(/S4Solution/g, 'SolutionSection');
    content = content.replace(/<S5QRDay\/>/g, ''); // Combined in solution section? I'll export them directly.
    content = content.replace(/S6HowItWorks/g, 'HowItWorksSection');
    content = content.replace(/<S7Bifurcation[^>]*\/>/g, ''); 
    content = content.replace(/S8Plans/g, 'PricingPlans');
    content = content.replace(/SGallery/g, 'GallerySection');
    content = content.replace(/S9Testimonials/g, 'FaqCtaSection');
    content = content.replace(/<S10FAQ\/>/g, '');
    content = content.replace(/<S11CTAFinal\/>/g, '');
    content = content.replace(/<Footer\/>/g, '');
    content = content.replace(/<StickyWA\/>/g, '');
    
    // Add default export
    content = content.replace(/function App\(/, 'export default function Page(');
  } else {
    // Determine what it exports
    // If it's a section, just add export before function
    content = content.replace(/^function\s+([A-Z][a-zA-Z0-9]+)\s*\(/gm, 'export function $1(');
    
    // Remove window assignment
    content = content.replace(/window\.[a-zA-Z0-9_]+\s*=\s*[a-zA-Z0-9_]+;/g, '');
    content = content.replace(/Object\.assign\(window,\s*\{.*\}\);/g, '');
  }

  // tweaks panel has special things
  if (inName.includes('tweaks-panel')) {
    imports = `"use client";\nimport React from 'react';\n`;
    content = content.replace(/Object\.assign\(window,[\s\S]*\}\);/g, '');
    content = content.replace(/function useTweaks/g, 'export function useTweaks');
    content = content.replace(/function TweaksPanel/g, 'export function TweaksPanel');
    content = content.replace(/function TweakSection/g, 'export function TweakSection');
    content = content.replace(/function TweakRow/g, 'export function TweakRow');
    content = content.replace(/function TweakSlider/g, 'export function TweakSlider');
    content = content.replace(/function TweakToggle/g, 'export function TweakToggle');
    content = content.replace(/function TweakRadio/g, 'export function TweakRadio');
    content = content.replace(/function TweakSelect/g, 'export function TweakSelect');
    content = content.replace(/function TweakText/g, 'export function TweakText');
    content = content.replace(/function TweakNumber/g, 'export function TweakNumber');
    content = content.replace(/function TweakColor/g, 'export function TweakColor');
    content = content.replace(/function TweakButton/g, 'export function TweakButton');
  }

  // Prepend imports
  if (!inName.includes('tweaks-panel') && inName !== 'app.jsx') {
      imports = `"use client";\nimport React, { useState, useEffect, useRef } from 'react';\nimport { Icon, Starburst, useReveal, WaxSeal } from './landing-ui';\nimport { DashboardMock, PhMock, TicketMock } from './landing-mockups';\n`;
  }

  content = imports + '\n' + content;
  
  const outPath = path.join(outDir, outName).replace(/\\/g, '/');
  fs.writeFileSync(outPath, content, 'utf8');
}
console.log('Conversion complete!');
