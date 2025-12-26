interface LogoProps {
  variant?: 'full' | 'icon' | 'monochrome' | 'food-accent';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export function Logo({ 
  variant = 'full', 
  size = 'md',
  showText = true,
  className = '' 
}: LogoProps) {
  const sizes = {
    sm: { container: 'w-6 h-6', text: 'text-xs', subtext: 'text-[8px]' },
    md: { container: 'w-8 h-8', text: 'text-sm', subtext: 'text-[10px]' },
    lg: { container: 'w-12 h-12', text: 'text-base', subtext: 'text-xs' },
    xl: { container: 'w-16 h-16', text: 'text-lg', subtext: 'text-sm' },
  };

  const sizeConfig = sizes[size];

  // Color configurations for different variants
  const getColors = () => {
    switch (variant) {
      case 'monochrome':
        return {
          bg: 'bg-slate-900',
          primary: 'text-white',
          secondary: 'text-slate-400',
          accent: 'text-slate-500',
          foodAccent: 'stroke-slate-600',
        };
      case 'food-accent':
        return {
          bg: 'bg-gradient-to-br from-slate-900 to-slate-800',
          primary: 'text-white',
          secondary: 'text-slate-300',
          accent: 'text-orange-500',
          foodAccent: 'stroke-orange-500',
        };
      default:
        return {
          bg: 'bg-slate-900',
          primary: 'text-white',
          secondary: 'text-slate-400',
          accent: 'text-slate-300',
          foodAccent: 'stroke-slate-400',
        };
    }
  };

  const colors = getColors();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Icon */}
      <div className={`${sizeConfig.container} ${colors.bg} rounded flex items-center justify-center relative overflow-visible flex-shrink-0`}>
        <svg 
          className={`${sizeConfig.container}`} 
          viewBox="0 0 32 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Haiyvra geometric layers */}
          <path 
            d="M16 5L6 10L16 15L26 10L16 5Z" 
            fill="currentColor"
            className={colors.primary}
          />
          <path 
            d="M6 18L16 23L26 18" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round"
            className={colors.primary}
          />
          <path 
            d="M6 14L16 19L26 14" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round"
            className={colors.primary}
          />
          
          {/* Subtle food element - cloche dome integrated into top layer */}
          {(variant === 'food-accent' || variant === 'full') && (
            <>
              <path 
                d="M12 5.5C12 5.5 13 4 16 4C19 4 20 5.5 20 5.5" 
                stroke="currentColor" 
                strokeWidth="1" 
                strokeLinecap="round"
                className={colors.foodAccent}
                opacity="0.6"
              />
              <circle 
                cx="16" 
                cy="27" 
                r="1.5" 
                fill="currentColor"
                className={variant === 'food-accent' ? colors.accent : colors.foodAccent}
                opacity="0.8"
              />
            </>
          )}
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${sizeConfig.text} ${colors.primary} tracking-tight`}>
            Haiyvra Dynamics
          </span>
          <span className={`${sizeConfig.subtext} ${colors.secondary} tracking-wide`}>
            Food Business Solutions
          </span>
        </div>
      )}
    </div>
  );
}

// Icon-only version
export function LogoIcon({ 
  variant = 'full',
  size = 'md',
  className = ''
}: Omit<LogoProps, 'showText'>) {
  return <Logo variant={variant} size={size} showText={false} className={className} />;
}

// Compact horizontal version for headers
export function LogoCompact({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-8 h-8 bg-slate-900 rounded flex items-center justify-center flex-shrink-0">
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 5L6 10L16 15L26 10L16 5Z" fill="white"/>
          <path d="M6 18L16 23L26 18" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M6 14L16 19L26 14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M12 5.5C12 5.5 13 4 16 4C19 4 20 5.5 20 5.5" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm text-slate-900">Haiyvra Dynamics</span>
        <span className="text-[10px] text-slate-600">Food Solutions</span>
      </div>
    </div>
  );
}

// Large branded version
export function LogoBranded({ 
  variant = 'food-accent',
  className = ''
}: { 
  variant?: 'full' | 'food-accent' | 'monochrome';
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <Logo variant={variant} size="xl" showText={false} />
      <div className="mt-4 text-center">
        <div className="text-2xl text-slate-900 mb-1 tracking-tight">Haiyvra Dynamics</div>
        <div className="text-sm text-slate-600 tracking-wide">FOOD BUSINESS SOLUTIONS</div>
      </div>
    </div>
  );
}
