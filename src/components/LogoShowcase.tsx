import { Logo, LogoIcon, LogoCompact, LogoBranded } from './Logo';
import { Download } from 'lucide-react';
import { BrandMockups } from './BrandMockups';
import { useState } from 'react';

export function LogoShowcase() {
  const [activeTab, setActiveTab] = useState<'logos' | 'mockups'>('logos');

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-slate-900 mb-4">Haiyvra Dynamics Logo System</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional brand identity combining technology and food service solutions
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setActiveTab('logos')}
              className={`px-6 py-2 rounded-lg transition-colors ${
                activeTab === 'logos'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              Logo Versions
            </button>
            <button
              onClick={() => setActiveTab('mockups')}
              className={`px-6 py-2 rounded-lg transition-colors ${
                activeTab === 'mockups'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              Brand Mockups
            </button>
          </div>
        </div>

        {activeTab === 'logos' ? (
          <>
            {/* Primary Logo Versions */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Primary Logo</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Full Logo - Light Background */}
                <div className="bg-white p-12 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-6">Full Logo - Light Background</div>
                  <div className="flex items-center justify-center py-8">
                    <Logo variant="full" size="lg" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-700">Website headers, marketing materials, documentation</div>
                  </div>
                </div>

                {/* Food Accent Logo */}
                <div className="bg-white p-12 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-6">Food Accent Version</div>
                  <div className="flex items-center justify-center py-8">
                    <Logo variant="food-accent" size="lg" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-700">Food-specific campaigns, promotional materials</div>
                  </div>
                </div>

                {/* Monochrome Logo */}
                <div className="bg-white p-12 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-6">Monochrome Version</div>
                  <div className="flex items-center justify-center py-8">
                    <Logo variant="monochrome" size="lg" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-700">Print materials, single-color applications</div>
                  </div>
                </div>

                {/* Inverted on Dark */}
                <div className="bg-slate-900 p-12 rounded-xl border border-slate-700">
                  <div className="text-sm text-slate-400 mb-6">Inverted - Dark Background</div>
                  <div className="flex items-center justify-center py-8">
                    <Logo variant="full" size="lg" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-700">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-300">Dark mode interfaces, premium materials</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Icon Versions */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Icon Versions</h2>
              <div className="grid md:grid-cols-4 gap-8">
                {/* Small Icon */}
                <div className="bg-white p-8 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-4">Small</div>
                  <div className="flex items-center justify-center py-6">
                    <LogoIcon variant="full" size="sm" />
                  </div>
                  <div className="text-xs text-slate-500 text-center mt-4">24×24px</div>
                </div>

                {/* Medium Icon */}
                <div className="bg-white p-8 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-4">Medium</div>
                  <div className="flex items-center justify-center py-6">
                    <LogoIcon variant="full" size="md" />
                  </div>
                  <div className="text-xs text-slate-500 text-center mt-4">32×32px</div>
                </div>

                {/* Large Icon */}
                <div className="bg-white p-8 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-4">Large</div>
                  <div className="flex items-center justify-center py-6">
                    <LogoIcon variant="full" size="lg" />
                  </div>
                  <div className="text-xs text-slate-500 text-center mt-4">48×48px</div>
                </div>

                {/* Extra Large Icon */}
                <div className="bg-white p-8 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-4">Extra Large</div>
                  <div className="flex items-center justify-center py-6">
                    <LogoIcon variant="food-accent" size="xl" />
                  </div>
                  <div className="text-xs text-slate-500 text-center mt-4">64×64px</div>
                </div>
              </div>
            </section>

            {/* Compact & Branded Versions */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Specialized Versions</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Compact Header Version */}
                <div className="bg-white p-12 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-6">Compact Header</div>
                  <div className="flex items-center justify-center py-8">
                    <LogoCompact />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-700">Website navigation, mobile headers, compact spaces</div>
                  </div>
                </div>

                {/* Branded Large Version */}
                <div className="bg-gradient-to-br from-slate-50 to-white p-12 rounded-xl border border-slate-200">
                  <div className="text-sm text-slate-600 mb-6">Branded Large</div>
                  <div className="flex items-center justify-center py-8">
                    <LogoBranded variant="food-accent" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Usage</div>
                    <div className="text-sm text-slate-700">Hero sections, landing pages, brand presentations</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Size Reference */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Size Reference</h2>
              <div className="bg-white p-12 rounded-xl border border-slate-200">
                <div className="flex items-end gap-8 justify-center">
                  <div className="text-center">
                    <Logo variant="full" size="sm" />
                    <div className="text-xs text-slate-500 mt-4">Small</div>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="md" />
                    <div className="text-xs text-slate-500 mt-4">Medium</div>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="lg" />
                    <div className="text-xs text-slate-500 mt-4">Large</div>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="xl" />
                    <div className="text-xs text-slate-500 mt-4">X-Large</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Logo Anatomy */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Logo Anatomy</h2>
              <div className="bg-white p-12 rounded-xl border border-slate-200">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                  <div>
                    <h3 className="text-slate-900 mb-4">Design Elements</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-slate-900 rounded flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm text-slate-900 mb-1">Primary Geometric Layers</div>
                          <div className="text-xs text-slate-600">Original Haiyvra identity - represents technology and infrastructure</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-slate-400 rounded flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm text-slate-900 mb-1">Food Service Element</div>
                          <div className="text-xs text-slate-600">Subtle cloche dome curve at top - minimal and professional</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-orange-500 rounded flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-sm text-slate-900 mb-1">Food Accent (Optional)</div>
                          <div className="text-xs text-slate-600">Warm orange tone for food-specific applications</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-slate-900 mb-4">Usage Guidelines</h3>
                    <ul className="space-y-3 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>Maintain minimum size of 24px for icon, 32px for full logo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>Use monochrome version for single-color applications</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>Food accent version for food-specific campaigns only</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>Always maintain clear space equal to icon height</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>Do not rotate, distort, or add effects to the logo</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Color Palette */}
            <section className="mb-16">
              <h2 className="text-slate-900 mb-8">Color Palette</h2>
              <div className="grid md:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className="w-full aspect-square bg-slate-900 rounded-xl mb-3 shadow-lg" />
                  <div className="text-sm text-slate-900 mb-1">Primary</div>
                  <div className="text-xs text-slate-600">#0f172a</div>
                  <div className="text-xs text-slate-500">Slate 900</div>
                </div>
                <div className="text-center">
                  <div className="w-full aspect-square bg-slate-600 rounded-xl mb-3 shadow-lg" />
                  <div className="text-sm text-slate-900 mb-1">Secondary</div>
                  <div className="text-xs text-slate-600">#475569</div>
                  <div className="text-xs text-slate-500">Slate 600</div>
                </div>
                <div className="text-center">
                  <div className="w-full aspect-square bg-slate-400 rounded-xl mb-3 shadow-lg" />
                  <div className="text-sm text-slate-900 mb-1">Tertiary</div>
                  <div className="text-xs text-slate-600">#94a3b8</div>
                  <div className="text-xs text-slate-500">Slate 400</div>
                </div>
                <div className="text-center">
                  <div className="w-full aspect-square bg-orange-500 rounded-xl mb-3 shadow-lg" />
                  <div className="text-sm text-slate-900 mb-1">Food Accent</div>
                  <div className="text-xs text-slate-600">#f97316</div>
                  <div className="text-xs text-slate-500">Orange 500</div>
                </div>
                <div className="text-center">
                  <div className="w-full aspect-square bg-white border-2 border-slate-200 rounded-xl mb-3 shadow-lg" />
                  <div className="text-sm text-slate-900 mb-1">Background</div>
                  <div className="text-xs text-slate-600">#ffffff</div>
                  <div className="text-xs text-slate-500">White</div>
                </div>
              </div>
            </section>

            {/* Download Section */}
            <section>
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-xl text-center">
                <h2 className="text-white mb-4">Download Logo Assets</h2>
                <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
                  Logo files available in SVG format for perfect scalability across all applications
                </p>
                <button className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-900 rounded-md hover:bg-slate-100 transition-colors">
                  <Download className="w-5 h-5" />
                  <span>Download Asset Package</span>
                </button>
              </div>
            </section>
          </>
        ) : (
          <BrandMockups />
        )}
      </div>
    </div>
  );
}