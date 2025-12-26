import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { FoodmantraLogoNew } from './FoodmantraLogoNew';

export function RestaurantFooter() {
  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  ];

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <FoodmantraLogoNew variant="horizontal" theme="dark" size="md" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Experience authentic flavors and culinary excellence. Every meal is a celebration of taste and tradition.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-red-500 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-slate-400 hover:text-red-500 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <a href="mailto:hello@foodmantra.com" className="text-slate-400 hover:text-red-500 transition-colors">
                  hello@foodmantra.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400">
                  123 Food Street<br />
                  Gourmet City, India
                </span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-white mb-4">Business Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between text-slate-400">
                <span>Monday - Friday</span>
                <span className="text-red-500">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between text-slate-400">
                <span>Saturday</span>
                <span className="text-red-500">11:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between text-slate-400">
                <span>Sunday</span>
                <span className="text-red-500">10:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Foodmantra. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-6">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-red-500 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Developer Credit */}
          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-500">
              Designed & Developed by{' '}
              <span className="text-red-500">Haiyvra Dynamics</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}