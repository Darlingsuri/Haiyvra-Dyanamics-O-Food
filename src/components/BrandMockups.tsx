import { Logo, LogoIcon, LogoCompact } from './Logo';

export function BrandMockups() {
  return (
    <div className="space-y-16">
      {/* Business Card Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">Business Card</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Front */}
          <div className="aspect-[1.75/1] bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl p-8 flex flex-col justify-between">
            <Logo variant="full" size="md" />
            <div className="text-white space-y-1">
              <div className="text-xs text-slate-400">FOOD BUSINESS SOLUTIONS</div>
            </div>
          </div>
          
          {/* Back */}
          <div className="aspect-[1.75/1] bg-white border-2 border-slate-200 rounded-2xl shadow-2xl p-8 flex flex-col justify-between">
            <div className="flex justify-end">
              <LogoIcon variant="food-accent" size="md" />
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <div>John Anderson</div>
              <div className="text-xs text-slate-600">Senior Solutions Architect</div>
              <div className="pt-2 space-y-1 text-xs text-slate-600">
                <div>food@haiyvra.com</div>
                <div>+1 (555) 123-4567</div>
                <div>San Francisco, CA</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Letterhead Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">Letterhead</h3>
        <div className="aspect-[8.5/11] bg-white border border-slate-300 rounded-lg shadow-xl p-12 max-w-2xl mx-auto">
          <div className="mb-12">
            <Logo variant="full" size="md" />
          </div>
          <div className="space-y-4 text-sm text-slate-600">
            <div className="h-2 bg-slate-200 rounded w-3/4" />
            <div className="h-2 bg-slate-200 rounded w-full" />
            <div className="h-2 bg-slate-200 rounded w-5/6" />
            <div className="h-2 bg-slate-200 rounded w-2/3" />
            <div className="h-8" />
            <div className="h-2 bg-slate-200 rounded w-full" />
            <div className="h-2 bg-slate-200 rounded w-full" />
            <div className="h-2 bg-slate-200 rounded w-4/5" />
          </div>
          <div className="mt-12 pt-8 border-t border-slate-200 text-xs text-slate-500 text-center">
            123 Market Street, San Francisco, CA 94103 | food@haiyvra.com | +1 (555) 123-4567
          </div>
        </div>
      </section>

      {/* App Icon Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">App Icons</h3>
        <div className="flex items-center justify-center gap-8">
          <div className="text-center">
            <div className="w-32 h-32 bg-slate-900 rounded-3xl shadow-2xl flex items-center justify-center mb-4">
              <LogoIcon variant="full" size="xl" />
            </div>
            <div className="text-sm text-slate-600">iOS</div>
          </div>
          <div className="text-center">
            <div className="w-32 h-32 bg-slate-900 rounded-2xl shadow-2xl flex items-center justify-center mb-4">
              <LogoIcon variant="full" size="xl" />
            </div>
            <div className="text-sm text-slate-600">Android</div>
          </div>
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl shadow-2xl flex items-center justify-center mb-4">
              <LogoIcon variant="food-accent" size="xl" />
            </div>
            <div className="text-sm text-slate-600">Food App</div>
          </div>
        </div>
      </section>

      {/* Social Media Mockups */}
      <section>
        <h3 className="text-slate-900 mb-8">Social Media</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Picture */}
          <div className="text-center">
            <div className="w-48 h-48 bg-white border-4 border-slate-200 rounded-full shadow-lg flex items-center justify-center mx-auto mb-4">
              <LogoIcon variant="food-accent" size="xl" />
            </div>
            <div className="text-sm text-slate-600">Profile Picture</div>
          </div>

          {/* Cover Photo Preview */}
          <div className="md:col-span-2">
            <div className="aspect-[3/1] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-lg shadow-lg flex items-center justify-center">
              <Logo variant="full" size="lg" />
            </div>
            <div className="text-sm text-slate-600 text-center mt-4">Cover Photo</div>
          </div>
        </div>
      </section>

      {/* Packaging Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">Packaging</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="aspect-square bg-white border-2 border-slate-200 rounded-xl shadow-xl flex items-center justify-center p-8">
            <div className="text-center">
              <LogoIcon variant="food-accent" size="xl" className="mb-4" />
              <div className="text-xs text-slate-500 mt-4">Delivery Box</div>
            </div>
          </div>
          <div className="aspect-square bg-slate-900 rounded-xl shadow-xl flex items-center justify-center p-8">
            <div className="text-center">
              <Logo variant="full" size="lg" />
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-orange-50 to-white border-2 border-orange-200 rounded-xl shadow-xl flex items-center justify-center p-8">
            <div className="text-center">
              <LogoIcon variant="food-accent" size="xl" className="mb-4" />
              <div className="text-xs text-orange-600 mt-4">Premium Package</div>
            </div>
          </div>
        </div>
      </section>

      {/* Signage Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">Signage</h3>
        <div className="aspect-[16/9] bg-gradient-to-br from-slate-100 to-slate-50 rounded-2xl shadow-2xl flex items-center justify-center p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="relative">
            <Logo variant="food-accent" size="xl" className="scale-150" />
          </div>
        </div>
      </section>

      {/* Vehicle Mockup */}
      <section>
        <h3 className="text-slate-900 mb-8">Vehicle Branding</h3>
        <div className="aspect-[2/1] bg-white border-2 border-slate-200 rounded-2xl shadow-2xl p-8 relative">
          <div className="absolute top-8 left-8">
            <Logo variant="full" size="lg" />
          </div>
          <div className="absolute bottom-8 right-8 text-right">
            <div className="text-xs text-slate-500">FOOD DELIVERY SERVICES</div>
            <div className="text-sm text-slate-700 mt-1">1-555-FOOD-123</div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <LogoIcon variant="food-accent" size="xl" className="opacity-10 scale-[3]" />
          </div>
        </div>
      </section>
    </div>
  );
}
