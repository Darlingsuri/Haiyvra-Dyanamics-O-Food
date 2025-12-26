import logoImage from 'figma:asset/481f0fa7113c84fadbb7ab3b3cdd0b1721bc36c3.png';

interface FoodmantraLogoNewProps {
  variant?: 'horizontal' | 'stacked' | 'icon-only';
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function FoodmantraLogoNew({ 
  variant = 'horizontal',
  theme = 'light',
  size = 'md',
  className = '' 
}: FoodmantraLogoNewProps) {
  const sizes = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16',
    xl: 'h-20',
  };

  const sizeClass = sizes[size];

  return (
    <div className={`${className}`}>
      <img 
        src={logoImage} 
        alt="Foodmantra Restaurant Logo" 
        className={`${sizeClass} w-auto object-contain`}
        style={{ mixBlendMode: 'lighten' }}
      />
    </div>
  );
}